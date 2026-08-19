# Portfolio — Hussain

A bento-grid personal site for a computer engineer / software developer, built
as a real React + Vite frontend. No backend: every value is authored in
`src/data/content.js`.

## Editing your details

Open `src/data/content.js`. The `profile` object at the top holds your name,
strapline, location and email — `location` is a placeholder (`"Remote · open to
work"`), so swap it for your city. Each tab's cards live in the `about`, `work`,
`achievements` and `toolbox` arrays below it; add or remove sections by editing
the `tabs` array and the matching entry in `panels`.

The sections are broad rather than one-per-project: every build lives under
**Work**, so a visitor reads three summaries instead of clicking through three
separate deep-dives. A card can link to a section with an ordinary fragment
href — `href: "#achievements"` opens that tab rather than scrolling nowhere.

Card kinds that no panel currently uses (`code`, `wash`, `themes`, `cta`,
`stickers`, `lockup`) are still implemented in `CardBodies.jsx` and wired up in
`Card.jsx`, so any of them can be dropped back in as one more entry in a panel
array.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
npm run lint
```

## Structure

```
src/
├── App.jsx                 page composition + active tab state
├── data/content.js         all copy, palette, and grid placement
├── hooks/
│   ├── useReveal.js        scroll-reveal (shared rAF watcher)
│   └── useCopy.js          clipboard + "copied" feedback
├── components/
│   ├── Header.jsx          wordmark + copyable email
│   ├── ProfileHero.jsx     avatar, name, location
│   ├── FilterTabs.jsx      tablist (roving tabindex, arrow-key nav)
│   ├── Card.jsx            card shell: placement, reveal, caption
│   ├── CardBodies.jsx      one body component per card kind
│   └── art/                SVG artwork (monogram, portrait, circuit,
│                           chart, seal, product mark, stickers)
└── styles/
    ├── tokens.css          colour, type, shape, motion variables
    ├── app.css             shell, header, hero, tabs, grid, reveal
    └── cards.css           bespoke card interiors
```

## Layout

The bento is a 12-column grid; each card declares `col/w/row/h` in
`content.js`. Narrower breakpoints derive their spans in `Card.jsx` rather than
each card hand-declaring three sets:

| Width    | Columns | Behaviour                                     |
| -------- | ------- | --------------------------------------------- |
| > 900px  | 12      | Explicit placement — the authored collage      |
| ≤ 900px  | 8       | Proportional spans, auto flow                  |
| ≤ 640px  | 2       | Prose cards full width, graphics half          |
| ≤ 359px  | 1       | Single stack                                   |

Two details worth keeping:

- Tracks are `minmax(0, 1fr)`, not `1fr`. A bare `1fr` is `minmax(auto, 1fr)`,
  so one card with long unbreakable content inflates its track and starves the
  rest — that produced 9px columns beside 143px ones on phones.
- Rows are `minmax(<n>px, auto)`. The fixed value sets the collage rhythm; the
  auto maximum lets a row grow when narrower columns reflow text taller, which
  otherwise gets clipped by the card's `overflow: hidden`.

## Interaction

- **Tabs** — four sections, each with its own set of cards. Exactly one is
  selected at a time (the first on load); there is no "show everything" state.
  Built to the ARIA tabs pattern: roving tabindex so the group is a single tab
  stop, arrow keys and Home/End to move, and the panel remounts on change so the
  cards replay their reveal. At four sections the strip fits a 375px phone
  without scrolling; add a fifth and it becomes a swipeable scroller again.
- **Copy** — the header email and every palette swatch copy on click. The
  Clipboard API is tried first with a `<textarea>` fallback when it *rejects*
  (unfocused document, insecure origin), not merely when it's absent.
- **Reveal** — cards fade up on scroll via one shared rAF-throttled watcher.
  Deliberately not IntersectionObserver: IO only fires on a *change* of
  intersection, so a card jumped over in one scroll reports `false → false` and
  would stay invisible permanently.
- **Counters** — metric figures and the chart total tick up when their card is
  revealed. Decimal places are preserved: `152.500` is a three-decimal KD
  amount, and rounding it to `153` would change the number being displayed. The
  settled figure lives in `aria-label`, so assistive tech never reads a
  mid-animation value.
- **Chart** — the line draws itself with a dash offset, then the area fades and
  the end point pops.
- **Tabs** — one pill slides between tabs rather than a background toggling off
  one and on to another, and the outgoing panel fades before the swap (React
  tears the old subtree down instantly, so there is no exit transition for
  free).
- **Parallax** — large artwork drifts a few pixels against the pointer. The
  hook writes `--px`/`--py` and CSS decides the distance, so a media query can
  switch it off; it never attaches on touch, where there is no hover position.
- **Chrome** — the header gains a hairline once scrolled, a back-to-top button
  fades in past 120px, hovering lifts cards, and buttons, pills, icons and rows
  all have press and hover states.

## Accessibility

Single `h1`; header/main/footer landmarks; every decorative SVG hidden and every
meaningful one labelled; tabs are a `role="tablist"` driving a labelled
`role="tabpanel"`; a `role="status"` announces section changes; a skip link that
becomes visible on focus; visible focus rings throughout; the back-to-top
button leaves the tab order while hidden; all motion disabled under
`prefers-reduced-motion`, where every entrance animation lands in its finished
state rather than leaving content invisible.

## LOYAC logo

`src/components/art/LoyacLogo.jsx` is generated from `public/loyac-logo.svg` —
the geometry and the brand green (`#00B74F`) are untouched. It is inlined rather
than loaded through `<img>` because an image exposes no internals to CSS, and
the animation needs to address each letter group.

On reveal the four groups rise and fade in ~120ms apart, then a white sheen
crosses the mark once, clipped to the letterforms so it reads as light on the
letters rather than a band passing over them. Both are scoped to `.reveal--in`
so a card still below the fold doesn't play its animation unseen, and under
`prefers-reduced-motion` the mark simply appears finished.

If you replace the SVG, re-run the generator note in that file's header —
the paths are declared once in `<defs>` and referenced by `<use>`.

## Assets

The portrait, the circuit artwork, the chart, the monogram, the degree seal and
the stickers are all drawn as SVG — replace `art/Avatar.jsx` with a photograph
when you have one. They stay sharp at any size and recolour with the theme.
Inter is loaded from Google Fonts with a system-font fallback, so the page
still renders correctly offline.
