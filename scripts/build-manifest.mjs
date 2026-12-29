#!/usr/bin/env node
/**
 * build-manifest.mjs
 *
 * Reads TSX (props), stories (variants/intents/sizes), CSS (tokens),
 * and tokens.json (L4 by prefix match) to validate or scaffold component manifests.
 *
 * Usage:
 *   node scripts/build-manifest.mjs --all              # Validate all manifests
 *   node scripts/build-manifest.mjs --component badge   # Validate one manifest
 *   node scripts/build-manifest.mjs --component badge --emit  # Scaffold stub manifest
 *   node scripts/build-manifest.mjs --component badge --stamp # Record a reviewed manifest's source hash
 *   node scripts/build-manifest.mjs --all --ci          # CI mode: exit 1 on any error
 */

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, basename, dirname } from 'node:path';
import { createHash } from 'node:crypto';

const ROOT = new URL('..', import.meta.url).pathname;
const STORIES_DIR = join(ROOT, 'apps/storybook/src/stories');
const MANIFESTS_DIR = join(ROOT, 'specs/components/manifests');
const TOKENS_PATH = join(ROOT, 'tokens/tokens.json');
const SCHEMA_PATH = join(ROOT, 'specs/schemas/component.v1.json');

// ---------------------------------------------------------------------------
// Token loading
// ---------------------------------------------------------------------------

function normalizeTokenKey(key) {
  return key
    .replace(/\./g, '-')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();
}

/**
 * CSS custom properties generated from one tokens.json leaf.
 *
 * Most leaves map 1:1. Two shapes in tokens.css do not:
 * - composite typography (`text.paragraph.s.light`) expands to one property per
 *   field. Size, line height and letter spacing are shared by all weights, so
 *   the weight segment only stays on font-weight.
 * - themed overlays (`state.overlay.hover.{light,dark}`) collapse to a single
 *   property that switches value with the theme.
 */
function cssNamesForLeaf(path, value) {
  const name = '--dls-' + path.map(normalizeTokenKey).join('-');

  if (path[0] === 'state' && path[1] === 'overlay' && ['light', 'dark'].includes(path[3])) {
    return [`--dls-state-${path[2]}-overlay`];
  }

  if (typeof value === 'object' && value !== null && value.fontSize !== undefined) {
    const hasWeight = ['light', 'medium', 'heavy'].includes(path.at(-1));
    const shared = hasWeight ? '--dls-' + path.slice(0, -1).map(normalizeTokenKey).join('-') : name;
    const names = [`${shared}-font-size`, `${shared}-line-height`, `${name}-font-weight`];
    if (value.letterSpacing !== undefined) names.push(`${shared}-letter-spacing`);
    return names;
  }

  return [name];
}

function flattenTokens(obj, path = []) {
  const names = [];
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v !== 'object' || v === null) continue;
    if (v.$value !== undefined) names.push(...cssNamesForLeaf([...path, k], v.$value));
    else names.push(...flattenTokens(v, [...path, k]));
  }
  return names;
}

async function loadTokenSet() {
  const raw = await readFile(TOKENS_PATH, 'utf8');
  return new Set(flattenTokens(JSON.parse(raw)));
}

// ---------------------------------------------------------------------------
// Component discovery
// ---------------------------------------------------------------------------

// Not library components: Storybook's demo pages.
const DEMO_FILES = new Set(['Header', 'Page']);
const SKIPPED_DIRS = new Set(['assets', 'foundations', 'dls-smoke', 'internal']);

function pascalToKebab(s) {
  return s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

/** Every PascalCase .tsx file is a component, including siblings such as list-item/List.tsx. */
async function discoverComponents(dir = STORIES_DIR, components = new Map()) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = new Set(entries.filter(e => e.isFile()).map(e => e.name));

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('_') && !SKIPPED_DIRS.has(entry.name)) {
        await discoverComponents(join(dir, entry.name), components);
      }
      continue;
    }

    const match = entry.name.match(/^([A-Z][A-Za-z0-9]*)\.tsx$/);
    if (!match || DEMO_FILES.has(match[1])) continue;

    const name = match[1];
    const kebabName = pascalToKebab(name);
    components.set(kebabName, {
      name,
      kebabName,
      tsxPath: join(dir, entry.name),
      storiesPath: files.has(`${name}.stories.tsx`) ? join(dir, `${name}.stories.tsx`) : null,
      cssPath: files.has(`${kebabName}.css`) ? join(dir, `${kebabName}.css`) : null,
    });
  }

  return components;
}

// ---------------------------------------------------------------------------
// TSX prop extraction
// ---------------------------------------------------------------------------

/** String values of a union alias, including the `(typeof VALUES)[number]` form. */
function resolveEnum(type, tsxContent) {
  const literals = text => text.match(/'([^']+)'/g)?.map(v => v.replace(/'/g, '')) ?? null;

  const constRef = type.match(/^\(typeof\s+(\w+)\)\[number\]$/);
  if (constRef) {
    const values = tsxContent.match(new RegExp(`const\\s+${constRef[1]}\\s*=\\s*\\[([^\\]]*)\\]`));
    return values ? literals(values[1]) : null;
  }

  if (/^\w+$/.test(type)) {
    const alias = tsxContent.match(new RegExp(`type\\s+${type}\\s*=\\s*([^;]+);`));
    return alias ? resolveEnum(alias[1].trim(), tsxContent) : null;
  }

  return /^(\|?\s*'[^']+'\s*)+$/.test(type) ? literals(type) : null;
}

async function withImportedTypes(tsx, tsxPath) {
  const paths = [...tsx.matchAll(/from\s+'(\.[^']*\/[A-Z]\w*)'/g)].map(m => `${join(dirname(tsxPath), m[1])}.tsx`);
  // Shared types may also live in a plain .ts file, such as calendar-dates.ts
  for (const m of tsx.matchAll(/import type [^;]*from\s+'(\.\/[a-z][\w-]*)'/g)) paths.push(`${join(dirname(tsxPath), m[1])}.ts`);
  const imported = await Promise.all(paths.map(path => readFile(path, 'utf8')));
  return [tsx, ...imported].join('\n');
}

/** `typeContext` is searched for type aliases: this file plus the siblings it imports types from. */
function extractProps(tsxContent, componentName, typeContext = tsxContent) {
  const props = [];

  const interfaceRe = new RegExp(
    `(?:export\\s+)?interface\\s+${componentName}Props[^{]*\\{([\\s\\S]*?)^\\}`,
    'm'
  );
  const match = tsxContent.match(interfaceRe);
  if (!match) return props;

  // Props the interface takes over from other local interfaces, such as CalendarFooterOptions
  const parents = (match[0].match(/\bextends\s+([^{]+)\{/)?.[1] ?? '').split(',').map(name => name.trim()).filter(name => /^\w+$/.test(name));
  const inherited = parents.map(name => typeContext.match(new RegExp(`interface\\s+${name}\\s*\\{([\\s\\S]*?)^\\}`, 'm'))?.[1] ?? '');
  const body = [match[1], ...inherited].join('\n');
  const propRe = /(?:\/\*\*\s*([\s\S]*?)\s*\*\/\s*)?(\w+|'[\w-]+')(\?)?:\s*([^;]+);/g;
  let m;

  while ((m = propRe.exec(body)) !== null) {
    const [, jsdoc, rawName, optional, rawType] = m;
    const name = rawName.replace(/'/g, '');
    if (name === 'children' && rawType.includes('ReactNode')) {
      props.push({ name, type: 'React.ReactNode', required: !optional, description: jsdoc?.trim() || undefined });
      continue;
    }

    const type = rawType.trim();
    const prop = { name, type, required: !optional };

    if (jsdoc) prop.description = jsdoc.replace(/\s+/g, ' ').trim();

    const values = resolveEnum(type, typeContext);
    if (values) prop.enum = values;

    props.push(prop);
  }

  // Extract defaults from destructuring
  const destructRe = /\(\s*\{([^}]+)\}/;
  const destructMatch = tsxContent.match(destructRe);
  if (destructMatch) {
    const assignments = destructMatch[1];
    const defaultRe = /(\w+)\s*=\s*(?:'([^']*)'|"([^"]*)"|(\d+(?:\.\d+)?)|(true|false)\b)/g;
    let dm;
    while ((dm = defaultRe.exec(assignments)) !== null) {
      const propName = dm[1];
      const val = dm[2] ?? dm[3] ?? dm[4] ?? dm[5];
      const prop = props.find(p => p.name === propName);
      if (prop && val !== undefined) {
        if (val === 'true') prop.default = true;
        else if (val === 'false') prop.default = false;
        else prop.default = val;
      }
    }
  }

  return props;
}

const GLOBAL_HTML_ATTRS = ['className', 'id', 'style', 'title', 'role', 'tabIndex', 'children', 'onClick'];
const INPUT_HTML_ATTRS = ['value', 'defaultValue', 'placeholder', 'disabled', 'readOnly', 'required', 'name', 'type', 'checked', 'maxLength'];

/** Whether the component's interface inherits `prop` from a React *HTMLAttributes type. */
function isInheritedProp(tsxContent, componentName, prop) {
  const match = tsxContent.match(new RegExp(`interface\\s+${componentName}Props\\s+extends\\s+([^{]+)\\{`));
  if (!match || !/HTMLAttributes/.test(match[1])) return false;
  if (match[1].includes(`'${prop}'`)) return false; // removed with Omit<>
  if (prop.startsWith('aria-') || GLOBAL_HTML_ATTRS.includes(prop)) return true;
  return /(Input|Textarea|Button|Select)HTMLAttributes/.test(match[1]) && INPUT_HTML_ATTRS.includes(prop);
}

/**
 * Manifests list data-variant / data-intent / data-size values, but the React
 * prop is not always called that (Tabs uses `type`, Chip's intent is `dot`).
 * Fall back to the one enum prop that holds every documented value.
 */
function sourceValuesFor(direct, manifestValues, props) {
  if (direct.length > 0 || manifestValues.length === 0) return direct;
  return props.find(p => p.enum && manifestValues.every(v => p.enum.includes(v)))?.enum ?? [];
}

function extractVariantsIntentsSizes(props) {
  const variants = props.find(p => p.name === 'variant')?.enum || [];
  const intents = props.find(p => p.name === 'intent')?.enum || [];
  const sizes = props.find(p => p.name === 'size')?.enum || [];
  return { variants, intents, sizes };
}

// ---------------------------------------------------------------------------
// Stories extraction
// ---------------------------------------------------------------------------

function extractFromStories(storiesContent) {
  const result = { variants: [], intents: [], sizes: [], title: null };

  const titleMatch = storiesContent.match(/title:\s*['"](?:Components\/)?([^'"]+)['"]/);
  if (titleMatch) result.title = titleMatch[1];

  const argTypesRe = /argTypes:\s*\{([\s\S]*?)\n\s*\}/;
  const argTypesMatch = storiesContent.match(argTypesRe);
  if (!argTypesMatch) return result;

  const body = argTypesMatch[1];

  for (const key of ['variant', 'intent', 'size']) {
    const re = new RegExp(`${key}:\\s*\\{[^}]*options:\\s*\\[([^\\]]+)\\]`);
    const m = body.match(re);
    if (m) {
      result[key === 'variant' ? 'variants' : key === 'intent' ? 'intents' : 'sizes'] =
        m[1].match(/'([^']+)'/g)?.map(s => s.replace(/'/g, '')) || [];
    }
  }

  return result;
}

// ---------------------------------------------------------------------------
// CSS token extraction
// ---------------------------------------------------------------------------

const stripComments = css => css.replace(/\/\*[\s\S]*?\*\//g, '');

function extractCssTokens(cssContent) {
  const names = [...stripComments(cssContent).matchAll(/var\(\s*(--dls-[\w-]+)/g)].map(m => m[1]);
  return [...new Set(names)].sort();
}

/** Token names in this component and everything it imports, e.g. the List inside a dropdown. */
async function collectReachableTokens(tsxPath, seen = new Set()) {
  const tokens = new Set();
  if (seen.has(tsxPath)) return tokens;
  seen.add(tsxPath);

  const tsx = await readFile(tsxPath, 'utf8');
  for (const t of tsx.match(/--dls-[\w-]+/g) ?? []) tokens.add(t);

  for (const [, spec] of tsx.matchAll(/(?:from|import)\s+'(\.[^']+)'/g)) {
    const target = join(dirname(tsxPath), spec);
    if (spec.endsWith('.css')) {
      for (const t of extractCssTokens(await readFile(target, 'utf8'))) tokens.add(t);
    } else if (/^[A-Z]\w*$/.test(basename(target))) {
      for (const t of await collectReachableTokens(`${target}.tsx`, seen)) tokens.add(t);
    }
  }

  return tokens;
}

// ---------------------------------------------------------------------------
// Source hash
// ---------------------------------------------------------------------------

function computeSourceHash(tsx, stories, css) {
  const h = createHash('sha256');
  h.update(tsx || '');
  h.update(stories || '');
  h.update(css || '');
  return h.digest('hex').slice(0, 16);
}

// ---------------------------------------------------------------------------
// Schema validation (the JSON Schema keywords component.v1.json uses)
// ---------------------------------------------------------------------------

async function loadSchema() {
  const raw = await readFile(SCHEMA_PATH, 'utf8');
  return JSON.parse(raw);
}

function jsonType(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function validateAgainstSchema(value, node, root, path = 'manifest') {
  if (node.$ref) {
    return validateAgainstSchema(value, root.$defs[node.$ref.replace('#/$defs/', '')], root, path);
  }

  const type = jsonType(value);
  if (node.type) {
    const allowed = [node.type].flat();
    if (!allowed.includes(type) && !(allowed.includes('integer') && Number.isInteger(value))) {
      return [`${path}: expected ${allowed.join(' or ')}, got ${type}`];
    }
  }

  const errors = [];
  if (node.enum && !node.enum.includes(value)) errors.push(`${path}: "${value}" is not one of ${node.enum.join(', ')}`);
  if (node.pattern && !new RegExp(node.pattern).test(value)) errors.push(`${path}: "${value}" doesn't match ${node.pattern}`);
  if (node.minimum !== undefined && value < node.minimum) errors.push(`${path}: ${value} is below ${node.minimum}`);

  if (type === 'array' && node.items) {
    value.forEach((item, i) => errors.push(...validateAgainstSchema(item, node.items, root, `${path}[${i}]`)));
  }

  if (type === 'object') {
    for (const field of node.required ?? []) {
      if (value[field] === undefined) errors.push(`${path}: missing required field "${field}"`);
    }
    for (const [key, child] of Object.entries(value)) {
      const childSchema = node.properties?.[key] ?? node.additionalProperties;
      if (childSchema === false) errors.push(`${path}: unknown field "${key}"`);
      else if (typeof childSchema === 'object') errors.push(...validateAgainstSchema(child, childSchema, root, `${path}.${key}`));
    }
  }

  return errors;
}

// ---------------------------------------------------------------------------
// Drift detection
// ---------------------------------------------------------------------------

function detectPropDrift(sourceProps, manifestProps) {
  const drift = [];
  const sourceNames = new Set(sourceProps.map(p => p.name));
  const manifestNames = new Set(manifestProps.map(p => p.name));

  for (const name of sourceNames) {
    if (!manifestNames.has(name)) {
      drift.push({ type: 'missing-in-manifest', prop: name });
    }
  }

  for (const name of manifestNames) {
    if (!sourceNames.has(name)) {
      drift.push({ type: 'missing-in-source', prop: name });
    }
  }

  for (const sp of sourceProps) {
    const mp = manifestProps.find(p => p.name === sp.name);
    if (!mp) continue;

    if (sp.required !== mp.required) {
      drift.push({ type: 'required-mismatch', prop: sp.name, source: sp.required, manifest: mp.required });
    }

    if (sp.default !== undefined && mp.default !== undefined && String(sp.default) !== String(mp.default)) {
      drift.push({ type: 'default-mismatch', prop: sp.name, source: sp.default, manifest: mp.default });
    }

    if (sp.enum && mp.enum) {
      const sourceEnum = new Set(sp.enum);
      const manifestEnum = new Set(mp.enum);
      for (const v of sourceEnum) {
        if (!manifestEnum.has(v)) drift.push({ type: 'enum-missing-in-manifest', prop: sp.name, value: v });
      }
      for (const v of manifestEnum) {
        if (!sourceEnum.has(v)) drift.push({ type: 'enum-missing-in-source', prop: sp.name, value: v });
      }
    }
  }

  return drift;
}

function detectTokenDrift(cssTokens, manifestTokens, allTokens, reachableTokens) {
  const drift = [];
  const manifestSet = new Set(manifestTokens);

  for (const token of cssTokens) {
    // Names outside tokens.json here are private layout variables set by the component.
    if (allTokens.has(token) && !manifestSet.has(token)) {
      drift.push({ type: 'token-missing-in-manifest', token });
    }
  }

  for (const token of manifestTokens) {
    if (!allTokens.has(token)) drift.push({ type: 'token-not-in-tokens-json', token });
    else if (!reachableTokens.has(token)) drift.push({ type: 'token-unused', token });
  }

  return drift;
}

/** `var(--dls-x)` with no fallback, where nothing defines --dls-x. */
function findUndefinedTokens(css, tsx, allTokens) {
  const source = stripComments(css);
  const names = [...source.matchAll(/var\(\s*(--dls-[\w-]+)\s*\)/g)].map(m => m[1]);
  return [...new Set(names)].filter(name =>
    !allTokens.has(name) && !new RegExp(`${name}['"]?\\s*:`).test(source + tsx));
}

/** CSS animates but never handles prefers-reduced-motion. */
function lacksReducedMotion(css) {
  const source = stripComments(css);
  return /(^|[\s;{])(transition|animation)(-[a-z]+)?\s*:/.test(source) && !source.includes('prefers-reduced-motion');
}

// ---------------------------------------------------------------------------
// Stub manifest generation
// ---------------------------------------------------------------------------

function generateStub(component, sourceProps, vis, cssTokens) {
  return {
    name: component.name,
    kebabName: component.kebabName,
    category: 'TODO',
    description: 'TODO',
    variants: vis.variants,
    intents: vis.intents,
    sizes: vis.sizes,
    props: sourceProps.map(p => {
      const out = { name: p.name, type: p.type, required: p.required };
      if (p.default !== undefined) out.default = p.default;
      if (p.enum) out.enum = p.enum;
      if (p.description) out.description = p.description;
      return out;
    }),
    tokens: cssTokens,
    states: {
      available: []
    },
    accessibility: {
      semanticElement: 'TODO'
    },
    figma: {
      componentSetUrl: 'TODO'
    },
    _meta: {
      generatedAt: new Date().toISOString(),
      generator: 'build-manifest@1.0.0',
      sourceHash: '0000000000000000'
    }
  };
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

/** Replace only the two _meta values, so stamping never reformats a hand-edited manifest. */
function stampMeta(raw, meta) {
  return raw
    .replace(/("sourceHash":\s*)"[^"]*"/, `$1"${meta.sourceHash}"`)
    .replace(/("generatedAt":\s*)"[^"]*"/, `$1"${meta.generatedAt}"`);
}

/** Manifests with no matching component, and the parts other manifests already document. */
async function readManifestIndex(components) {
  const orphans = [];
  const documentedParts = new Set();
  for (const file of (await readdir(MANIFESTS_DIR)).filter(f => f.endsWith('.json'))) {
    if (!components.has(basename(file, '.json'))) orphans.push(file);
    const { subComponents = [] } = JSON.parse(await readFile(join(MANIFESTS_DIR, file), 'utf8'));
    subComponents.forEach(name => documentedParts.add(name));
  }
  return { orphans, documentedParts };
}

async function processComponent(component, allTokens, schema, { emit = false, stamp = false, documentedParts = new Set() } = {}) {
  const report = { name: component.name, kebab: component.kebabName, errors: [], warnings: [], info: [] };

  // Read source files
  const tsx = await readFile(component.tsxPath, 'utf8');
  const stories = component.storiesPath ? await readFile(component.storiesPath, 'utf8') : null;
  const css = component.cssPath ? await readFile(component.cssPath, 'utf8') : null;

  // Extract from source
  const sourceProps = extractProps(tsx, component.name, await withImportedTypes(tsx, component.tsxPath));
  const vis = extractVariantsIntentsSizes(sourceProps);
  const storiesData = stories ? extractFromStories(stories) : null;
  const cssTokens = css ? extractCssTokens(css) : [];
  const sourceHash = computeSourceHash(tsx, stories, css);

  // Cross-check stories vs TSX
  if (storiesData) {
    for (const key of ['variants', 'intents', 'sizes']) {
      const storyVals = new Set(storiesData[key]);
      const tsxVals = new Set(vis[key]);
      for (const v of storyVals) {
        if (!tsxVals.has(v)) report.warnings.push(`Stories ${key} value "${v}" not in TSX type`);
      }
      for (const v of tsxVals) {
        if (!storyVals.has(v) && storyVals.size > 0) report.warnings.push(`TSX ${key} value "${v}" not in stories argTypes`);
      }
    }
  }

  if (css) {
    for (const t of findUndefinedTokens(css, tsx, allTokens)) report.warnings.push(`CSS uses undefined token "${t}"`);
    if (lacksReducedMotion(css)) report.warnings.push('CSS animates without a prefers-reduced-motion rule');
  }

  // Check manifest
  const manifestPath = join(MANIFESTS_DIR, `${component.kebabName}.json`);
  let manifest = null;
  try {
    manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  } catch (err) {
    if (err.code !== 'ENOENT') {
      report.errors.push(`Manifest can't be read: ${err.message}`);
      return report;
    }
    if (emit) {
      const stub = generateStub(component, sourceProps, vis, cssTokens);
      stub._meta.sourceHash = sourceHash;
      await writeFile(manifestPath, JSON.stringify(stub, null, 2) + '\n');
      report.info.push(`Emitted stub manifest → ${manifestPath}`);
      return report;
    }
    if (documentedParts.has(component.name)) report.info.push("Documented in its parent's manifest");
    else report.warnings.push('No manifest found (use --emit to scaffold)');
    return report;
  }

  // Schema validation
  report.errors.push(...validateAgainstSchema(manifest, schema, schema));

  // Prop drift
  if (sourceProps.length > 0 && manifest.props) {
    // A manifest may also describe props of parts exported from the same file (AccordionItem).
    const partProps = new Set((manifest.subComponents ?? []).flatMap(part => extractProps(tsx, part).map(p => p.name)));
    const propDrift = detectPropDrift(sourceProps, manifest.props).filter(d => d.type !== 'missing-in-source'
      || !(partProps.has(d.prop) || isInheritedProp(tsx, component.name, d.prop)));
    for (const d of propDrift) {
      if (d.type === 'missing-in-manifest') report.errors.push(`Prop "${d.prop}" in TSX but missing from manifest`);
      else if (d.type === 'missing-in-source') report.warnings.push(`Prop "${d.prop}" in manifest but not in TSX`);
      else if (d.type === 'required-mismatch') report.warnings.push(`Prop "${d.prop}" required: TSX=${d.source}, manifest=${d.manifest}`);
      else if (d.type === 'default-mismatch') report.warnings.push(`Prop "${d.prop}" default: TSX="${d.source}", manifest="${d.manifest}"`);
      else if (d.type === 'enum-missing-in-manifest') report.warnings.push(`Prop "${d.prop}" enum value "${d.value}" in TSX but not in manifest`);
      else if (d.type === 'enum-missing-in-source') report.warnings.push(`Prop "${d.prop}" enum value "${d.value}" in manifest but not in TSX`);
    }
  }

  // Token drift
  if (manifest.tokens) {
    const reachableTokens = await collectReachableTokens(component.tsxPath);
    const tokenDrift = detectTokenDrift(cssTokens, manifest.tokens, allTokens, reachableTokens);
    for (const d of tokenDrift) {
      if (d.type === 'token-missing-in-manifest') report.warnings.push(`CSS token "${d.token}" not listed in manifest`);
      else if (d.type === 'token-not-in-tokens-json') report.warnings.push(`Manifest token "${d.token}" not found in tokens.json`);
      else if (d.type === 'token-unused') report.warnings.push(`Manifest token "${d.token}" not used by the component or its parts`);
    }
  }

  // Variants/intents/sizes drift
  for (const key of ['variants', 'intents', 'sizes']) {
    const manifestVals = manifest[key] || [];
    const sourceVals = sourceValuesFor(vis[key], manifestVals, sourceProps);
    const srcSet = new Set(sourceVals);
    const manSet = new Set(manifestVals);
    for (const v of srcSet) {
      if (!manSet.has(v)) report.warnings.push(`${key} value "${v}" in TSX but missing from manifest`);
    }
    for (const v of manSet) {
      if (!srcSet.has(v)) report.warnings.push(`${key} value "${v}" in manifest but not in TSX type`);
    }
  }

  // Source hash staleness
  if (manifest._meta?.sourceHash !== sourceHash) {
    if (stamp && report.errors.length === 0 && report.warnings.length === 0) {
      manifest._meta.sourceHash = sourceHash;
      manifest._meta.generatedAt = new Date().toISOString();
      await writeFile(manifestPath, stampMeta(await readFile(manifestPath, 'utf8'), manifest._meta));
      report.info.push(`Stamped source hash ${sourceHash}`);
    } else {
      report.warnings.push(`Source changed since the manifest was reviewed (manifest: ${manifest._meta?.sourceHash}, current: ${sourceHash})`);
      if (stamp) report.info.push('Not stamped: fix the issues above first');
    }
  }

  return report;
}

async function main() {
  const args = process.argv.slice(2);
  const all = args.includes('--all');
  const ci = args.includes('--ci');
  const emit = args.includes('--emit');
  const stamp = args.includes('--stamp');
  const componentIdx = args.indexOf('--component');
  const targetKebab = componentIdx >= 0 ? args[componentIdx + 1] : null;

  if (!all && !targetKebab) {
    console.log('Usage:');
    console.log('  node scripts/build-manifest.mjs --all              # Validate all');
    console.log('  node scripts/build-manifest.mjs --component badge  # Validate one');
    console.log('  node scripts/build-manifest.mjs --component badge --emit   # Scaffold stub');
    console.log('  node scripts/build-manifest.mjs --component badge --stamp  # Record source hash after review');
    console.log('  node scripts/build-manifest.mjs --all --ci         # CI mode (exit 1 on errors)');
    process.exit(0);
  }

  const [allTokens, schema, components] = await Promise.all([
    loadTokenSet(),
    loadSchema(),
    discoverComponents(),
  ]);

  const targets = all ? [...components.values()] : [components.get(targetKebab)].filter(Boolean);

  if (targets.length === 0) {
    console.error(`Component "${targetKebab}" not found in ${STORIES_DIR}`);
    process.exit(1);
  }

  if (stamp && all) {
    console.error('--stamp records that one manifest was reviewed; use it with --component <name>');
    process.exit(1);
  }

  const { orphans, documentedParts } = await readManifestIndex(components);

  let totalErrors = 0;
  let totalWarnings = 0;

  if (all) {
    for (const file of orphans) console.log(`\n✗ ${file}\n  ERROR: Manifest has no matching component`);
    totalErrors += orphans.length;
  }

  for (const component of targets) {
    const report = await processComponent(component, allTokens, schema, { emit, stamp, documentedParts });

    const hasIssues = report.errors.length > 0 || report.warnings.length > 0;
    if (!hasIssues && !report.info.length && all) continue;

    const icon = report.errors.length > 0 ? '✗' : report.warnings.length > 0 ? '⚠' : '✓';
    console.log(`\n${icon} ${report.name} (${report.kebab})`);

    for (const e of report.errors) console.log(`  ERROR: ${e}`);
    for (const w of report.warnings) console.log(`  WARN:  ${w}`);
    for (const i of report.info) console.log(`  INFO:  ${i}`);

    totalErrors += report.errors.length;
    totalWarnings += report.warnings.length;
  }

  console.log(`\n--- Summary: ${targets.length} components, ${totalErrors} errors, ${totalWarnings} warnings ---`);

  if (ci && totalErrors > 0) {
    process.exit(1);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
