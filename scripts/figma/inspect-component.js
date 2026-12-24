// Read-only Figma inspector for /refine-component.
//
// Runs inside Figma, not Node: paste this file into the official MCP tool
// `use_figma`, with TARGET_ID set to the node id from the Figma link
// ("6489-1187" in the URL is "6489:1187" here). It never edits the file.
//
// Accepts a component, a variant, a component set, a frame or a page.
// Returns { snapshot, findings, page }:
//   snapshot -> save as specs/figma-snapshots/<component-kebab>.json
//   findings -> cleanup candidates, grouped per component set
//   page     -> top-level frames, for the page layout check
//   rawSpacing -> gaps and paddings outside components, such as the playground, without a variable
const TARGET_ID = 'REPLACE_WITH_NODE_ID';

const target = await figma.getNodeByIdAsync(TARGET_ID);
if (!target) return { error: `Node ${TARGET_ID} not found` };
let page = target;
while (page && page.type !== 'PAGE') page = page.parent;
if (!page) return { error: `Node ${TARGET_ID} is not on a page` };
await figma.setCurrentPageAsync(page);

const isVariant = (n) => n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET';
function resolveOwners(node) {
  if (isVariant(node)) return [node.parent];
  if (node.type === 'COMPONENT_SET' || node.type === 'COMPONENT') return [node];
  if (!('findAllWithCriteria' in node)) return [];
  return node.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }).filter((n) => !isVariant(n));
}
const owners = resolveOwners(target);
if (owners.length === 0) return { error: `No components inside ${target.type} "${target.name}"` };

const GENERIC_LAYER = /^(frame|group|rectangle|ellipse|vector|line|component|instance|slot|union|subtract|text|auto layout)( \d+)?$/i;
const cleanName = (key) => key.replace(/#[^#]+$/, '');

// Collects samples without letting the return value grow with the variant count.
function makeBag() {
  const bag = {};
  return {
    add(kind, text, id) {
      const group = (bag[kind] = bag[kind] || {});
      const entry = (group[text] = group[text] || { count: 0, sampleId: id });
      entry.count += 1;
    },
    done() {
      const out = {};
      for (const [kind, group] of Object.entries(bag)) {
        const rows = Object.entries(group).sort((a, b) => b[1].count - a[1].count);
        out[kind] = rows.slice(0, 15).map(([text, e]) => `${text} (x${e.count}, ${e.sampleId})`);
        if (rows.length > 15) out[kind].push(`and ${rows.length - 15} more`);
      }
      return out;
    },
  };
}

// The component's own layers. Layers inside nested instances belong to another component.
function ownLayers(root) {
  const layers = [];
  const walk = (node) => {
    for (const child of node.children || []) {
      layers.push(child);
      if (child.type !== 'INSTANCE') walk(child);
    }
  };
  walk(root);
  return layers;
}

// Fingerprint of how a component looks, so a later run can tell that a color, size or
// layout changed. Layer and variant names are left out: renaming is not a visual change.
const LOOK_FIELDS = [
  'type', 'visible', 'width', 'height', 'opacity', 'rotation', 'fills', 'strokes', 'strokeWeight', 'dashPattern',
  'effects', 'topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius', 'layoutMode', 'layoutWrap',
  'itemSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'primaryAxisAlignItems',
  'counterAxisAlignItems', 'layoutSizingHorizontal', 'layoutSizingVertical', 'fontName', 'fontSize', 'lineHeight',
  'textStyleId', 'textAlignHorizontal', 'boundVariables',
];
function fingerprint(text) {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    a = Math.imul(a ^ code, 2654435761);
    b = Math.imul(b ^ code, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (b >>> 0).toString(16).padStart(8, '0') + (a >>> 0).toString(16).padStart(8, '0');
}
const lookOf = (node) => JSON.stringify(LOOK_FIELDS.map((field) => {
  const value = field in node ? node[field] : null;
  return typeof value === 'number' ? Math.round(value * 100) / 100 : typeof value === 'symbol' ? 'mixed' : value;
}));

function checkBindings(node, bag) {
  const bound = node.boundVariables || {};
  for (const field of ['fills', 'strokes']) {
    const styleId = field === 'fills' ? node.fillStyleId : node.strokeStyleId;
    if (styleId || !Array.isArray(node[field])) continue;
    for (const paint of node[field]) {
      if (paint.type !== 'SOLID' || paint.visible === false) continue;
      if (!paint.boundVariables || !paint.boundVariables.color) bag.add('unboundColor', `${node.name}: ${field}`, node.id);
    }
  }
  const numeric = ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'];
  if ('layoutMode' in node && node.layoutMode !== 'NONE') {
    numeric.push('paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom');
    if (node.primaryAxisAlignItems !== 'SPACE_BETWEEN') numeric.push('itemSpacing');
  }
  for (const field of numeric) {
    if (typeof node[field] === 'number' && node[field] > 0 && !bound[field]) {
      bag.add('unboundSize', `${node.name}: ${field}=${node[field]}`, node.id);
    }
  }
  if (node.type === 'TEXT' && !node.textStyleId && !bound.fontSize) bag.add('textWithoutStyle', node.name, node.id);
}

async function inspect(owner) {
  const variants = owner.type === 'COMPONENT_SET' ? owner.children.filter((c) => c.type === 'COMPONENT') : [owner];
  const definitions = owner.componentPropertyDefinitions;
  const bag = makeBag();
  const referenced = new Set();
  const nested = {};
  const looks = [];

  for (const variant of variants) {
    let look = lookOf(variant);
    checkBindings(variant, bag);
    for (const layer of ownLayers(variant)) {
      const refs = layer.componentPropertyReferences || {};
      look += lookOf(layer);
      Object.values(refs).forEach((key) => referenced.add(key));
      if (GENERIC_LAYER.test(layer.name) && !refs.characters) bag.add('genericLayerName', `${layer.type} "${layer.name}"`, layer.id);
      if (layer.visible === false && !refs.visible) bag.add('hiddenLayerWithoutProperty', layer.name, layer.id);
      if (layer.type === 'TEXT' && !refs.characters) bag.add('textWithoutProperty', `${layer.name}: "${layer.characters.slice(0, 40)}"`, layer.id);
      if (layer.type === 'INSTANCE') {
        const main = await layer.getMainComponentAsync();
        const source = main ? (isVariant(main) ? main.parent : main) : null;
        look += main ? main.key : '';
        const sourceName = source ? source.name : 'missing main component';
        const entry = (nested[`${layer.name} > ${sourceName}`] = nested[`${layer.name} > ${sourceName}`] || {
          count: 0,
          exposed: 0,
          properties: source ? Object.keys(source.componentPropertyDefinitions).map(cleanName) : [],
        });
        entry.count += 1;
        if (layer.isExposedInstance) entry.exposed += 1;
        continue; // Styling of nested instances is owned by their own component.
      }
      checkBindings(layer, bag);
    }
    looks.push(fingerprint(look));
  }

  const properties = [];
  for (const [key, def] of Object.entries(definitions)) {
    const name = cleanName(key);
    const row = { name, type: def.type };
    if (def.type === 'VARIANT') {
      row.options = def.variantOptions;
      row.default = def.defaultValue;
    } else if (def.type === 'BOOLEAN' || def.type === 'TEXT') {
      row.default = def.defaultValue;
    }
    if (def.type === 'INSTANCE_SWAP' || def.type === 'SLOT') row.preferredCount = (def.preferredValues || []).length;
    if (def.type === 'SLOT') {
      row.described = Boolean(def.description);
      if (!def.description) bag.add('slotWithoutDescription', name, owner.id);
      if (def.slotSettings) row.slotSettings = def.slotSettings;
    }
    properties.push(row);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) bag.add('propertyNameStyle', `${def.type} "${name}"`, owner.id);
    if (def.type !== 'VARIANT' && !referenced.has(key)) bag.add('unusedProperty', `${def.type} "${name}"`, owner.id);
    if (row.preferredCount === 0) bag.add('noPreferredInstances', `${def.type} "${name}"`, owner.id);
  }

  // A full matrix has one variant for every combination of variant options.
  const axes = properties.filter((p) => p.type === 'VARIANT');
  const comboKey = (values) => axes.map((a) => `${a.name}=${values[a.name]}`).join(', ');
  const present = {};
  if (axes.length) {
    for (const variant of variants) {
      const combo = comboKey(variant.variantProperties || {});
      present[combo] = (present[combo] || 0) + 1;
    }
  }
  let combos = axes.length ? [{}] : [];
  for (const axis of axes) combos = combos.flatMap((c) => axis.options.map((o) => ({ ...c, [axis.name]: o })));
  const missing = combos.map(comboKey).filter((combo) => !present[combo]);
  const duplicates = Object.keys(present).filter((combo) => present[combo] > 1);

  if (!owner.description) bag.add('noDescription', owner.name, owner.id);
  if (!owner.documentationLinks || owner.documentationLinks.length === 0) bag.add('noDocumentationLink', owner.name, owner.id);

  return {
    set: {
      name: owner.name,
      nodeId: owner.id,
      key: owner.key,
      look: fingerprint(looks.sort().join()),
      properties,
      matrix: {
        expected: axes.length ? combos.length : 1,
        actual: variants.length,
        missingCount: missing.length,
        missing: missing.slice(0, 12),
        duplicates: duplicates.slice(0, 12),
      },
    },
    findings: { name: owner.name, ...bag.done(), nestedInstances: nested },
  };
}

const results = [];
for (const owner of owners) results.push(await inspect(owner));

// Frames outside components, such as playground examples. Components are covered by checkBindings.
const rawSpacing = {};
const SPACING_FIELDS = ['itemSpacing', 'counterAxisSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'];
function findRawSpacing(node) {
  if (['INSTANCE', 'COMPONENT', 'COMPONENT_SET'].includes(node.type)) return;
  if ('layoutMode' in node && node.layoutMode !== 'NONE') {
    for (const field of SPACING_FIELDS) {
      if (field === 'itemSpacing' && node.primaryAxisAlignItems === 'SPACE_BETWEEN') continue;
      if (field === 'counterAxisSpacing' && node.layoutWrap !== 'WRAP') continue;
      if (!node[field] || (node.boundVariables && node.boundVariables[field])) continue;
      const key = `${node.name}: ${field}=${node[field]}`;
      rawSpacing[key] = rawSpacing[key] || { count: 0, example: node.id };
      rawSpacing[key].count += 1;
    }
  }
  for (const child of node.children || []) findRawSpacing(child);
}
page.children.forEach(findRawSpacing);

const box = (n) => ({ name: n.name, type: n.type, id: n.id, x: Math.round(n.x), y: Math.round(n.y), width: Math.round(n.width), height: Math.round(n.height) });
return {
  snapshot: { capturedAt: new Date().toISOString(), page: page.name, sets: results.map((r) => r.set) },
  findings: results.map((r) => r.findings),
  page: page.children.slice(0, 40).map(box),
  rawSpacing,
};
