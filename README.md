# Portfolio — Hussain

A bento-grid personal site for a computer engineer / software developer, built
as a real React + Vite frontend. No backend: every value is authored in
`src/data/content.js`.

**Zero runtime dependencies beyond React.** The command palette, the fuzzy
matcher, the routing, the theme system, the dialogs, the animations and the
scroll machinery are all written here — no UI kit, no animation library, no
router, no search package.

## Highlights

| Feature | Where |
| --- | --- |
| ⌘K command palette with fuzzy search over every card | `components/CommandPalette.jsx`, `lib/fuzzy.js` |
| Theme system with a View-Transitions clip-path wipe | `hooks/useTheme.js` |
| Case studies that morph out of the card you clicked | `App.jsx` → `components/CardDetail.jsx` |
| Hash routing — back button, reload and shareable links | `hooks/useHashRoute.js` |
| Pointer spotlight across the whole grid, one listener | `hooks/useSpotlight.js` |
| Decoding hero text, live local clock, reading progress | `hooks/useScramble.js`, `useClock.js`, `useScrollProgress.js` |
| Print/PDF that expands every section into a CV | `App.jsx` (`printing`), `styles/tokens.css` |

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
npm run check    # assertions for the search matcher and index
npm run shots    # re-capture the live-project screenshots
```

## Structure

```
src/
├── App.jsx                 composition, routing, commands, shortcuts
├── data/content.js         all copy, case studies, palette, grid placement
├── lib/
│   ├── fuzzy.js            subsequence matcher, scoring, highlight ranges
│   └── searchIndex.js      palette corpus, derived from content.js
├── hooks/
│   ├── useReveal.js        scroll-reveal (shared rAF watcher)
│   ├── useCopy.js          clipboard + "copied" feedback
│   ├── useTheme.js         system/light/dark + the View-Transitions wipe
│   ├── useHashRoute.js     #tab and #tab/card ↔ app state
│   ├── useDialog.js        native <dialog> driven from React state
│   ├── useHotkeys.js       global bindings with input/dialog guards
│   ├── useSpotlight.js     delegated pointer light across the grid
│   ├── useScramble.js      decoding hero text (writes the DOM directly)
│   ├── useScrollProgress.js  reading progress, as a CSS variable
│   ├── useClock.js         timezone-correct local time
│   ├── useParallax.js      pointer drift on large artwork
│   ├── useCountUp.js       figures that tick to their value
│   └── useScrolled.js      one shared "has scrolled" signal
├── components/
│   ├── Header.jsx          wordmark, search trigger, theme, email
│   ├── ProfileHero.jsx     avatar, decoding strapline, local time
│   ├── FilterTabs.jsx      tablist (roving tabindex, arrow-key nav)
│   ├── Card.jsx            card shell: placement, reveal, expand, morph
│   ├── CardBodies.jsx      one body component per card kind
│   ├── CommandPalette.jsx  ⌘K search over cards, sections and commands
│   ├── CardDetail.jsx      the case study behind an expandable card
│   ├── ShortcutsDialog.jsx keyboard reference
│   ├── ThemeToggle.jsx     three-state radiogroup
│   ├── ScrollProgress.jsx  header progress bar
│   └── art/                SVG artwork (monogram, portrait, circuit,
│                           chart, seal, product mark, stickers)
└── styles/
    ├── tokens.css          light + dark tokens, view transitions, print
    ├── app.css             shell, header, hero, tabs, grid, reveal
    ├── cards.css           bespoke card interiors, spotlight, expand
    └── overlays.css        palette, case study, shortcuts, theme switch

scripts/check-search.mjs    assertions for the matcher and the derived index
scripts/capture-shots.mjs   screenshots for the live-project cards
public/shots/               …where they land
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
- **Spotlight** — a light follows the pointer across the grid. One delegated
  listener on the container, not one per card: thirty subscriptions each calling
  `getBoundingClientRect()` per frame is thirty forced layouts. The rect is
  cached while the pointer stays on a card, so tracking across one costs no
  layout at all.

## Experience

The Work panel opens with where I have worked, before what I have built — it is
the first thing an employer looks for. Each employer is one `experience` card:
a full-width row set like a line on a CV, with the company's mark, a sentence
about the company, and the particulars (`meta`) down the right-hand side. On a
phone the three columns stack and the particulars move under a hairline.

The mark is a white chip holding the company's initials (`monogram`). To use an
official logo instead, drop the file in `public/` and set `image` on the card —
the chip is the same frame the degree card gives the AUK logo, so the layout
does not change. Add your job title and dates as two more `meta` rows; the
card's `EDIT ME` note in `content.js` shows the shape.

## Live projects

Deployed sites get their own card kind: an iPad, and nothing else. No name, no
description, no label over the screen — the screenshot is the whole statement,
and a caption would only say in words what the picture already says. The tile
carries no background or outline either; the device *is* the card.

Unlabelled to look at is not unlabelled to a screen reader. Each site's name and
blurb stay on the card record, where the command palette searches them and the
button takes its accessible name from them — "discover kuwait", "auknotes.com"
and "interactive map" all still find the right tile.

Bezel proportions come from the device's own width (a percentage `padding`
resolves against width on every side), so they hold at any tile size rather than
looking chunky on a phone and hairline on a wide screen. The screen carries the
capture's exact aspect ratio, so the page fills it with nothing cropped.

Two bands. The first is standalone products; the second is three of the ten
shops running on the commerce platform — different catalogue, different theme,
different delivery rules, one API and one checkout underneath. Opening three
visibly different storefronts is the difference between *claiming* that and
*showing* it, which is why they get their own row rather than being mixed in.
A site's `group` decides which band it lands in.

`npm run shots` captures the previews into `public/shots`, at **1194×834 — iPad
Pro 11" in landscape**. Not an arbitrary crop: the cards present these inside an
iPad, so capturing at the device's real viewport means the screen fills the
bezel exactly and the sites lay themselves out the way they actually would on
that device. The script reads `liveSites` from `content.js`, so adding a project
is all it takes to have it captured — there is no second list of URLs to keep in
step. Pass a filter to re-capture one: `npm run shots -- verso`.

It drives Chrome over the **DevTools protocol** rather than the `--screenshot`
flag, for two reasons the flag cannot cover. The first is JPEG: PNG is the wrong
codec for a photograph, and the two storefronts full of product shots came out
at ~345 KB each as PNG against ~85 KB as quality-82 JPEG — the six together went
from 1.1 MB to 444 KB. The second is knowing when a page is actually ready;
`--virtual-time-budget` is a guess, `Page.loadEventFired` plus a settle delay is
an answer, and every one of these sites renders on the client. No dependency
either way: Node 22 ships a global `WebSocket`, and Chrome speaks the protocol
over one.

**The grid gets pictures; the dialog gets the real thing.** Thumbnails are
static images — three live third-party page loads sitting in the grid is exactly
what makes a portfolio feel heavy, and at ~100 KB each, lazy-loaded, a picture
costs less than one embed would. The iframe is only mounted while the preview
dialog is open.

Clicking a project opens it **running inside the page**. The site loads for real
in an iframe at a chosen viewport width and is scaled to fit — the same trick a
browser's device toolbar uses: render at the logical size, then `transform:
scale()` the result. Switching to Phone gives the site a genuine 390px viewport,
so its own media queries fire and you are looking at its real mobile layout
rather than a squashed desktop one.

Two details that took a screenshot to get right:

- A transform changes pixels but not layout. The scaler still *occupies* its
  full 1440×900, so it needs a wrapper sized to the scaled result — otherwise it
  overflows the dialog and the centring has nothing real to centre.
- The cue over the screen is a glyph, never a word, and its colours are fixed
  rather than themed. What sits behind it is a screenshot of somebody else's
  site and can be any colour — a themed cue disappeared entirely on the one
  project with a dark hero. A dark disc carries it over pale pages, a light ring
  carries it over dark ones. It is faint at rest rather than absent, because a
  hover-only affordance never appears at all on a phone — which would leave a
  tile whose whole purpose is "tap me" with nothing saying so.

The frame is sandboxed without `allow-top-navigation`, so a framed page cannot
navigate the portfolio out from under the visitor. A site that refuses to be
framed still fires `onLoad` — with a browser error page we cannot read across
origins — so there is no reliable way to detect the refusal. Rather than
claiming what went wrong, a timer offers the way out.

The window's viewport carries the capture's exact `aspect-ratio`, so the
thumbnail is never cropped. Letting it flex to fill the tile instead meant
`object-fit: cover` trimming the sides, which cut the headline clean off one of
the sites. A thumbnail that lies about the layout is worse than a shorter card.

## The folder card

Each panel opens with a section marker drawn as a macOS folder — back panel with
its tab, three sheets of paper, front flap, and the pills sitting on the flap.
Hovering opens it: the flap tips forward off its bottom edge and the sheets rise
out of it.

It is built from positioned boxes, not one SVG, because it has to fill a bento
tile whose aspect ratio changes at every breakpoint — a stretched SVG turns
circular corners into ellipses and the shape stops reading as an icon. The one
part that needs a path is the tab, whose right edge sweeps into the back panel
through two *opposing* curves; no combination of `border-radius` makes an
S-bend. That strip is a fixed 20px tall with a viewBox proportioned to how it
actually renders, so it is never stretched enough to distort.

Two details that are easy to get wrong: the back panel's top-left corner must be
square, or it curves away underneath the tab and bites a notch out of the left
edge; and the front flap has to be the *same width* as the back, because a
folder is one piece of card folded — inset the flap and it reads as a pocket.

## Making the cards fill their tiles

The bento's rhythm comes from fixed row tracks, but a card's copy rarely fills
one — so a top-aligned body left a third to a half of nearly every tile empty,
and that, more than anything else, is what made the grid read as unfinished.
Three passes fixed it, and none of them were decoration:

- **Prose, degree and scholarship bodies are centred.** The leftover becomes
  margin above *and* below, which is composition rather than shortfall. The
  caption keeps its `margin-top: auto` and stays pinned to the foot.
- **Technology cards became a spec sheet.** Six cards used to huddle a row of
  chips at the top and leave the bottom two thirds bare. They are now numbered
  lists with hairline rules, and the rows are `flex: 1 1 auto` so they take
  their content height and then share whatever the tile has left — filling a
  short tile and a tall one alike without either being told how tall it is.
  (`flex-basis: 0` divides the space perfectly evenly but collapses to nothing
  in the auto-height cards on phones.) The orders table fills the same way.
- **The role card is set as a headline**, not at the shared card-title size. It
  is the one line on the page that says what I do.

Each heading also gained a short rule that wipes in with the reveal — editorial
furniture, but it gives the eye somewhere to land on a card that is otherwise a
wall of text.

## Things that move for a reason

- **Current runs through the circuit board.** The traces are declared once as
  data and drawn twice: static copper, and a bright layer on top carrying one
  short dash per trace. Sliding `stroke-dashoffset` one full period walks that
  segment from the die out to the pad — no per-frame work, and no second set of
  path data to drift out of sync.
- **The monogram writes itself on**, stroke by stroke, in the order a hand would.
- **The personal-mark tile has construction guides** behind it — cap height,
  x-height, baseline, descender and a centre line — the way a logo is presented
  in a brand manual. They come up on hover. The space around a mark is the
  subject of a page like that, and guides are how you say so.

Both the circuit and the signature lean on the same trick, and it is worth
knowing: **`pathLength="1"`** renormalises a path so its length is 1 whatever
its real geometry. That makes one `stroke-dasharray` in CSS correct for all five
monogram strokes and all eight traces at once. Without it every path needs its
own measured dash length — and they finish at different times, or the dash
crosses a short trace and falls off the end of a long one. That was a real bug
here, caught in a screenshot, not a hypothetical.

## The award card

The headline of the Achievements panel gets its own card kind rather than being
a prose card with a yellow background — deep ink so the gold reads, a laurel
seal with light behind it, a foil sweep across the title, and the particulars
pinned along the foot like a plaque.

**The wreath is computed, not drawn.** Each leaf is placed on a circle by polar
angle, pointed outward from the centre and then raked toward the top, and scaled
along a sine so each branch is fullest at its middle. Density, sweep, radius and
rake are five constants at the top of `art/LaurelSeal.jsx`. That also buys the
animation: the leaves are a list, so each index becomes a CSS animation delay
and the wreath grows out from its base.

The angle is the whole trick. Leaves laid *tangent* to the circle — the first
version — read as a dashed ring; laid purely *radial* they read as a sunburst.
A laurel is the angle between the two.

**The rays are one element and no images.** A `repeating-conic-gradient` draws
the spokes; on its own that is a hard-edged pinwheel filling the box, so a
radial `mask` — hollow in the middle, faded at the rim — turns it into light
ringing the seal rather than a graphic washing across it.

**The foil** is a gradient painted across the title and clipped to the glyphs
with `background-clip: text`, sized at 250% so animating `background-position`
sweeps a bright band through the letters. The ramp is gold at *both* ends on
purpose: an asymmetric one leaves the letters a different shade depending on
where the sweep stopped — and under reduced motion, where the global switch
collapses every animation to its final frame, "wherever it stopped" is the only
state anyone sees.

One trap worth naming, since it bites twice in this file: a CSS `transform`
*replaces* an SVG `transform` attribute rather than composing with it. Each leaf
therefore has its placement on a wrapper `<g>` and its animation on the path
inside, and `transform-box: fill-box` is what makes `transform-origin` resolve
against the leaf's own bounds instead of the SVG canvas corner.

## Command palette

`Ctrl`/`⌘` + `K`. Searches every card in every panel, every section, and a set
of page commands — one ranked list, no mode to switch between.

The corpus in `lib/searchIndex.js` is *derived* from `content.js`, so adding a
card makes it findable and there is no second list to forget to update.

The matcher in `lib/fuzzy.js` is a subsequence scorer, not a substring test:
`rtk` finds "Redux Toolkit" and `adm dash` finds "Admin Dashboard". Scoring
rewards consecutive runs, word-boundary starts and camelCase edges, and
penalises gaps and late starts — so `api` prefers "API & Data" to the same three
letters scattered through a paragraph.

The part worth reading is the **two passes**. A single greedy left-to-right scan
matches `dash` against "**A**dmin **D**ashboard" as the `d` of *Admin* plus
`ash` — a valid subsequence, a nonsense highlight, and a score punished for a
gap it never needed. So the forward scan only establishes the earliest index the
match can *end* at, and a backward scan from there takes the rightmost valid
position for each character, pulling the match tight. `npm run check` has that
exact case as a regression.

Ranked results carry their match ranges, so highlights are rendered as real
`<mark>` elements rather than through `dangerouslySetInnerHTML`.

## Theme

Three states — system, light, dark — because "follow the OS" is a real choice,
and a two-way switch has no way back to it.

The boot script in `index.html` resolves the stored preference to a concrete
`data-theme` before first paint. That kills the flash of the wrong palette, and
it means the stylesheet needs **one** dark block instead of duplicating forty
tokens across a media query and an attribute selector.

Switching runs through the View Transitions API: the browser snapshots the old
and new document, and JS animates a `clip-path` circle outward from the control
that was pressed. One animation over the whole page, so cards, artwork and SVGs
change together instead of racing forty separate transitions. Without the API,
or under reduced motion, the attribute simply flips.

No card declares a per-theme text colour. Every card *background* is re-pointed
to a dark tone instead, so card text can stay `--ink` in both themes — the
alternative needs a paired ink token for all twelve and gets one wrong.

## Case studies

Cards are terse on purpose; the depth lives in a dialog and is opened on demand.
Only cards with a `detail` block in `content.js` are expandable — the rest have
nothing more to say and don't advertise that they do.

Opening one is a **shared-element morph**: the card and the dialog claim the
same `view-transition-name`, but never simultaneously (two live elements sharing
a name aborts the transition). `flushSync` puts the name on the card, the
transition callback moves it to the dialog in one commit, and the browser tweens
between them. No FLIP maths, no cloned ghost element. See `openDetail` in
`App.jsx`.

Every dialog on the page is a native `<dialog>` opened with `showModal()`, which
brings focus containment, an inert background, Escape, top-layer stacking and
focus restoration for free. `hooks/useDialog.js` adds only the two things the
element doesn't do: an exit animation and backdrop-click dismissal.

## Routing and print

The URL owns the open panel and the open case study — `#work`, or
`#work/work-commerce`. Back closes what you just opened, a reload keeps your
place, and a case study can be linked to directly (the reader has a **Copy
link** button for exactly that).

`Ctrl`/`⌘` + `P` re-renders **every** section into the page first, each under its
own heading, then prints — a printout of one tab is three quarters of a CV.
`beforeprint` is handled with `flushSync`, because React's batched render would
otherwise land after the browser has already taken its snapshot.

## Keyboard

| Key | Action |
| --- | --- |
| `⌘`/`Ctrl` + `K` | Command palette |
| `1` – `4` | Jump to a section |
| `←` `→` | Move between tabs (while one is focused) |
| `D` | Cycle theme |
| `C` | Copy email |
| `G` | Back to top |
| `?` | Shortcut reference |
| `Esc` | Close whatever is open |

Letter shortcuts are suppressed while a text field has focus, and while a modal
is open — a modal owns the keyboard until it is dismissed.

## Accessibility

Single `h1`; header/main/footer landmarks; every decorative SVG hidden and every
meaningful one labelled; tabs are a `role="tablist"` driving a labelled
`role="tabpanel"`; a `role="status"` announces section changes; a skip link that
becomes visible on focus; visible focus rings throughout; the back-to-top
button leaves the tab order while hidden; all motion disabled under
`prefers-reduced-motion`, where every entrance animation lands in its finished
state rather than leaving content invisible.

The palette follows the combobox-with-listbox pattern: focus stays in the text
field and `aria-activedescendant` moves instead. Moving DOM focus into the list
works for a mouse and strands a screen reader outside the field it is meant to
be typing into.

The decoding strapline writes `textContent` straight to its node, so it is
hidden from the accessibility tree and the full set of lines is exposed once,
statically, beside it — nobody is read a stream of half-decoded noise. The theme
control is a `radiogroup` with a roving tabindex, not three separate buttons.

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
