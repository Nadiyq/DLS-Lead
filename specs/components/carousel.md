---
name: Carousel
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/carousel/Carousel.tsx
  - apps/storybook/src/stories/carousel/carousel.css
  - tokens/tokens.json
---

# Carousel

## Metadata

- Category: content / layout
- Orientations: `horizontal | vertical`

## Overview

Use `Carousel` for paginated content — image galleries, card decks, or feature highlights. Includes optional arrows, dots, and slide labels.

## Anatomy

- Root
- Viewport with sliding track
- CarouselArrow (prev/next, optional)
- PaginationDots (pagination, optional)
- Slide label (optional)
- CarouselItem (individual slide)

## Tokens Used

- `--dls-color-component-carousel-*`
- `--dls-radius-component-carousel`
- `--dls-spacing-*`

## Props / API

- `orientation`
- `visibleItems` — items visible at once
- `showLabel`, `showDots`, `showArrows`
- `current` — controlled slide index
- `onSlideChange`
- `aria-label` — names the carousel for screen readers, default "Carousel"
- `children` — CarouselItem elements

## States

- default
- arrow disabled at boundaries
- active dot
- slide transitions

## Behaviour

- One dot per position, not per slide: 5 slides with 3 visible have 3 dots.
- Slides out of view are `inert`, so Tab and screen readers skip them.
- The viewport is as wide as the visible slides and sits in the middle. Give all slides the same size.
- On touch screens the slides follow the finger. A swipe of 40px or more changes the slide, a long one moves several. Swipes across the carousel, or past the first and last slide, scroll the page as usual.
- Slides can be `CarouselItem` with a photo, or a `Card`.

## Code Example

```tsx
<Carousel aria-label="Photos of the apartment" visibleItems={2}>
  <CarouselItem width={132} height={132}><img src="/kitchen.jpg" alt="Kitchen" /></CarouselItem>
  <CarouselItem width={132} height={132}><img src="/bedroom.jpg" alt="Bedroom" /></CarouselItem>
  <CarouselItem width={132} height={132}><img src="/balcony.jpg" alt="Balcony" /></CarouselItem>
</Carousel>
```

## Cross-References

- [../patterns/composition.md](../patterns/composition.md)
