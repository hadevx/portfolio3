/**
 * Static content. No API — every value here is authored.
 *
 * Grid placement is expressed against a 12-column desktop grid:
 *   col / w  → column start and width
 *   row / h  → row start and height (one row unit ≈ 104px)
 * Narrower breakpoints ignore `col`/`row` and flow automatically; see Card.jsx.
 *
 * ── EDIT ME ──────────────────────────────────────────────────────────────
 * `profile` below holds the personal details. Location especially is a
 * placeholder — swap it for your city, or drop the field to hide the line.
 */

export const profile = {
  name: "Hussain",
  role: "Computer Engineer · Software Developer",
  /* Cycled one at a time by the decode animation in the hero (useScramble).
     Keep them within a few characters of each other — the effect resolves in
     place, so a line twice the length of its neighbour reflows the block as it
     lands. */
  lines: [
    "Computer engineer, software developer.",
    "I build things for the web, end to end.",
    "React interfaces. Node APIs. Schemas.",
    "Full-stack, from the model to the pixel.",
  ],
  location: "Remote · open to work",
  /* IANA zone, not an offset — see useClock for why that distinction matters. */
  timezone: "Asia/Kuwait",
  email: "hkosaimi@gmail.com",
  github: "https://github.com/",
};

/**
 * Each tab owns a panel. There is no "show everything" state.
 *
 * These are broad sections, not one tab per project: everything I've built
 * lives under Work, so a visitor reads three summaries instead of clicking
 * through three separate deep-dives.
 */
export const tabs = [
  { id: "about", label: "About me" },
  { id: "work", label: "Work" },
  { id: "achievements", label: "Achievements" },
  { id: "toolbox", label: "Toolbox" },
];

export const brandPalette = [
  { name: "Indigo", hex: "#5B6CFF" },
  { name: "Butter", hex: "#F5D64F" },
  { name: "Blush", hex: "#F2A6C0" },
  { name: "Periwinkle", hex: "#A9BEE9" },
  { name: "Ink", hex: "#191932" },
  { name: "Lime", hex: "#E9F58C" },
  { name: "Lilac", hex: "#E8DFF9" },
  { name: "Cream", hex: "#F6F1E4" },
];

export const uiThemes = [
  { name: "Ivory", bg: "#f7f4ec", accent: "#1c1a15" },
  { name: "Graphite", bg: "#f4f5f7", accent: "#18181b" },
  { name: "Ocean", bg: "#eef3f8", accent: "#14384f" },
  { name: "Forest", bg: "#eef4ee", accent: "#1f4230" },
  { name: "Bronze", bg: "#f9f2e6", accent: "#4a3218" },
  { name: "Pink", bg: "#fbf0f3", accent: "#7d2545" },
];

export const orderRows = [
  { customer: "Sara Ahmed", total: "41.500", status: "Delivered" },
  { customer: "Omar Khaled", total: "19.750", status: "Processing" },
  { customer: "Layla Nasser", total: "27.000", status: "Processing" },
  { customer: "Yousef Ali", total: "34.250", status: "Delivered" },
  { customer: "Mona Saleh", total: "12.500", status: "Cancelled" },
];

export const endpoints = [
  { method: "GET", path: "/api/products", note: "filter · paginate" },
  { method: "POST", path: "/api/orders", note: "create order" },
  { method: "PUT", path: "/api/orders/:id/cancel", note: "admin only" },
  { method: "GET", path: "/api/users/admin/me", note: "session check" },
  { method: "DELETE", path: "/api/category/:id", note: "guarded" },
];

/**
 * Live projects — sites that are deployed and that a visitor can go and use.
 *
 * `shot` is a screenshot in public/shots, captured by `npm run shots`. Adding a
 * project here is all it takes: the capture script reads this array, so there
 * is no second list of URLs to keep in step.
 *
 * `group` decides which band a site appears in: "product" for things that are
 * their own thing, "storefront" for shops running on the commerce platform.
 * Three of those are here on purpose — the Commerce Platform card claims ten
 * shops on one API and one checkout, and opening three visibly different ones
 * is the difference between asserting that and showing it.
 *
 * ── EDIT ME ──────────────────────────────────────────────────────────────
 * `blurb` and `tags` below describe what each site visibly does — they were
 * written from the live pages, not from the code. Add the stack you actually
 * built each one with; that is the part a visitor cannot see and the part an
 * employer wants. Order is the order they appear on the page.
 */
export const liveSites = [
  {
    id: "site-discoverkuwait",
    group: "product",
    name: "Discover Kuwait",
    domain: "discoverkuwait.org",
    href: "https://discoverkuwait.org",
    blurb:
      "An interactive journey through Kuwait's six governorates: an explorable map, landmark histories, a quiz challenge and exploration points to collect. Arabic-first, with an English toggle and its own dark mode.",
    tags: ["Interactive map", "Arabic + English", "Accounts"],
    shot: "shots/discoverkuwait.jpg",
  },
  {
    id: "site-auknotes",
    group: "product",
    name: "AUKNOTES",
    domain: "auknotes.com",
    href: "https://auknotes.com",
    blurb:
      "A study platform built by students for students: organised lecture notes, past exams and resources per course, a forum, and a tutor finder — free to use.",
    tags: ["Courses", "Forum", "Accounts"],
    shot: "shots/auknotes.jpg",
  },
  {
    id: "site-webschema",
    group: "product",
    name: "WebSchema",
    domain: "webschema.online",
    href: "https://webschema.online",
    blurb:
      "The site for a web development studio — services, selected work, testimonials and a quote request, in Arabic, with a light and dark theme.",
    tags: ["Studio site", "Arabic", "Light + dark"],
    shot: "shots/webschema.jpg",
  },

  /* --- Shops on the commerce platform ---
     Same API, same checkout, same deployment. What differs between them is
     data: theme, catalogue, delivery rules, copy. */
  {
    id: "site-verso",
    group: "storefront",
    name: "VERSO",
    domain: "storefront5.webschema.online",
    href: "https://storefront5.webschema.online/",
    blurb:
      "An independent bookshop — fiction, poetry, history and ideas, chosen by booksellers who read for a living.",
    tags: ["Bookshop", "Storefront 5"],
    shot: "shots/verso.jpg",
  },
  {
    id: "site-nova",
    group: "storefront",
    name: "NOVA",
    domain: "storefront6.webschema.online",
    href: "https://storefront6.webschema.online/",
    blurb:
      "A curated electronics house — audio, computing, imaging and play.",
    tags: ["Electronics", "Storefront 6"],
    shot: "shots/nova.jpg",
  },
  {
    id: "site-axiom",
    group: "storefront",
    name: "AXIOM",
    domain: "storefront9.webschema.online",
    href: "https://storefront9.webschema.online/",
    blurb:
      "Considered essentials, built from honest materials and made to outlast the season.",
    tags: ["Essentials", "Storefront 9"],
    shot: "shots/axiom.jpg",
  },
];

export const marketplaceCards = [
  { title: "Orders, search and fulfilment", tone: "violet" },
  { title: "Product catalogue with variants", tone: "cream" },
  { title: "Customers, roles and blocking", tone: "lime" },
  { title: "Coupons and discounts", tone: "butter" },
  { title: "Delivery zones and fees", tone: "blush" },
];

/* -------------------------------------------------------------------------- */
/* About                                                                      */
/* -------------------------------------------------------------------------- */

const about = [
  {
    id: "about-folder",
    kind: "folder",
    col: 1,
    w: 3,
    row: 1,
    h: 2,
    pills: ["About me"],
  },
  {
    id: "about-role",
    kind: "role",
    col: 4,
    w: 3,
    row: 1,
    h: 2,
    outlined: true,
    title: "Computer Engineer & Software Developer",
    caption: "What I do",
  },
  {
    id: "about-intro",
    kind: "prose",
    col: 7,
    w: 2,
    row: 1,
    h: 2,
    bg: "var(--c-vermilion)",
    onDark: true,
    text: "I build full-stack web applications: React interfaces, Node APIs, and the data models underneath. Right now I'm building a multi-storefront commerce platform.",
    /* Fragments that name a tab switch to it; see App.jsx. */
    link: { label: "See my work", href: "#work" },
  },
  {
    id: "about-circuit",
    kind: "circuit",
    col: 9,
    w: 4,
    row: 1,
    h: 4,
    bg: "var(--c-maroon)",
    onDark: true,
    caption:
      "I started in computer engineering. The habit of thinking in systems — signals, state, trade-offs — never left.",
  },
  {
    id: "about-stack",
    kind: "stack",
    col: 1,
    w: 2,
    row: 3,
    h: 4,
    bg: "var(--c-navy)",
    onDark: true,
    title: "Daily drivers",
    groups: [{ items: ["React", "TypeScript", "Vite", "Node.js", "Express", "MongoDB"] }],
    caption: "The stack I reach for first.",
  },
  {
    id: "about-mark",
    kind: "monogram",
    col: 3,
    w: 2,
    row: 3,
    h: 2,
    bg: "var(--c-lime)",
    link: { label: "Get in touch", href: `mailto:${profile.email}` },
  },
  {
    id: "about-values",
    kind: "prose",
    col: 5,
    w: 4,
    row: 3,
    h: 2,
    bg: "var(--c-yellow)",
    icon: "pencil",
    title: "What I care about in a codebase:",
    text: "Code that reads like the code around it. States that actually exist — loading, empty, error. Interfaces that work on a phone and with a keyboard. Fixes at the cause, not the symptom.",
  },
  {
    id: "about-approach",
    kind: "prose",
    col: 3,
    w: 5,
    row: 5,
    h: 2,
    bg: "var(--c-forest)",
    onDark: true,
    title: "I like problems with real constraints",
    text: "The interesting part of engineering isn't the happy path — it's the expired session, the half-deleted batch, the phone on a slow connection. Most of my best work has been finding the bug nobody had reproduced yet and closing it properly.",
    link: { label: "Read how I debug", href: "#achievements" },
  },
  {
    id: "about-degree",
    kind: "badge",
    col: 8,
    w: 2,
    row: 5,
    h: 2,
    bg: "var(--c-mint)",
    caption: "B.Sc. Computer Engineering",
  },
  {
    id: "about-loyac",
    kind: "loyac",
    col: 1,
    w: 12,
    row: 7,
    h: 2,
    outlined: true,
    title: "LOYAC Scholarship",
    text: "Recipient of the LOYAC scholarship — support from the Lothan Youth Achievement Center that backed my computer engineering studies.",
    caption: "Scholarship · LOYAC",
  },
  {
    id: "about-writing",
    kind: "prose",
    col: 10,
    w: 3,
    row: 5,
    h: 2,
    outlined: true,
    icon: "pencil",
    title: "I write about what I build",
    text: "Notes on the bugs worth remembering and the decisions behind them.",
    /* Two segments open a case study directly rather than just its section —
       see useHashRoute. */
    link: { label: "Read a write-up", href: "#achievements/ach-debug" },
  },
];

/* -------------------------------------------------------------------------- */
/* Work — where I have worked, then every project, in one panel               */
/*                                                                            */
/* One summary card per project rather than a tab each, so the whole body of  */
/* work is readable in a single pass. The supporting cards are the artefacts  */
/* worth seeing — a screen, a table, a chart — not a full feature list.       */
/* -------------------------------------------------------------------------- */

/**
 * One row of live-project tiles.
 *
 * Built from `liveSites` rather than written out, so a project is added in one
 * place. Three to a row on the 12-column grid; a fourth would wrap onto the
 * next row and collide with whatever is placed there, so `row` is passed in per
 * band rather than derived.
 */
const band = (group, row) =>
  liveSites
    .filter((site) => site.group === group)
    .map((site, i) => ({
      id: site.id,
      kind: "site",
      col: 1 + i * 4,
      w: 4,
      row,
      /* Just tall enough for the device. With the name and description gone,
         the mockup is the whole tile. */
      h: 3,
      /* `site` is what makes the tile open a live preview rather than a case
         study — see Card.jsx and SitePreview.jsx. The name and blurb stay on
         the card for the palette to search, though neither is rendered. */
      site,
      title: site.name,
      text: site.blurb,
    }));

const work = [
  {
    id: "work-folder",
    kind: "folder",
    col: 1,
    w: 3,
    row: 1,
    h: 2,
    pills: ["Work", "6 shipped", "2025–2026"],
  },
  {
    id: "work-intro",
    kind: "prose",
    col: 4,
    w: 5,
    row: 1,
    h: 2,
    bg: "var(--c-lavender)",
    title: "Three parts of one system.",
    text: "A commerce platform, the dashboard it is run from, and the API underneath — one codebase, built end to end.",
    caption: "Overview",
  },
  {
    id: "work-stack",
    kind: "stack",
    col: 9,
    w: 4,
    row: 1,
    h: 2,
    bg: "var(--c-plumb)",
    title: "Built with",
    groups: [
      { items: ["React 19", "TypeScript", "Vite", "Redux Toolkit", "Express", "Mongoose"] },
    ],
  },

  /* --- Experience ---
     Where I have worked, ahead of what I have built: it is the first thing an
     employer looks for on a Work page. One full-width row per employer, so each
     reads as a line on a CV rather than as one more project tile — newest
     first, the way a CV is read.

     ── EDIT ME ── (applies to both cards)
     Only facts about the company are filled in below, so nothing on the page
     is guessed. Add your job title and dates as two more `meta` rows:
       { label: "Role", value: "Software Developer" },
       { label: "Period", value: "2024 – 2025" },
     Each card shows its company logo from public/ (`image`). Wide logos get
     a wider white chip automatically. Remove `image` to fall back to the
     `monogram` initials.                                                     */
  {
    id: "work-pai",
    kind: "experience",
    col: 1,
    w: 12,
    row: 3,
    h: 2,
    bg: "var(--c-navy)",
    onDark: true,
    eyebrow: "Experience · Current",
    title: "Public Authority for Industry",
    monogram: "PAI",
    image: `${import.meta.env.BASE_URL}pai-logo.jpg`,
    text: "I work at the Public Authority for Industry, the Kuwaiti government body that develops and regulates the industrial sector — in its Electricity Laboratory, which tests electrical and electronic devices against Kuwaiti safety standards.",
    meta: [
      { label: "Department", value: "Electricity Laboratory" },
      { label: "Sector", value: "Government · Industry" },
      { label: "Location", value: "Kuwait" },
    ],
    href: "https://www.pai.gov.kw/en/web/guest/about-pai",
    hrefLabel:
      "Public Authority for Industry — visit the authority's website (opens in a new tab)",
  },
  {
    id: "work-beshara",
    kind: "experience",
    col: 1,
    w: 12,
    row: 5,
    h: 2,
    bg: "var(--c-periwinkle)",
    eyebrow: "Experience",
    title: "Beshara Group",
    monogram: "BG",
    image: `${import.meta.env.BASE_URL}beshara.png`,
    text: "I worked at Beshara Group, a Kuwaiti IT services and consulting company that builds, integrates and maintains enterprise and e‑government systems for public- and private-sector clients.",
    meta: [
      { label: "Sector", value: "IT services & consulting" },
      { label: "Location", value: "Kuwait" },
    ],
    /* `href` makes the whole tile a link to the company; see Card.jsx. */
    href: "https://ebeshara.com",
    hrefLabel: "Beshara Group — visit the company's website (opens in a new tab)",
  },

  /* --- Commerce platform --- */
  {
    id: "work-commerce",
    kind: "prose",
    col: 1,
    w: 5,
    row: 7,
    h: 3,
    bg: "var(--c-vermilion)",
    onDark: true,
    title: "Commerce Platform",
    text: "Ten themed storefronts on one API and one checkout: a product catalogue with variants, coupons and discounts, delivery zones, and an order pipeline that runs from cart through to fulfilment.",
    caption: "React · Redux Toolkit · Express · MongoDB",
    detail: {
      summary:
        "Ten storefronts that look nothing alike, running on one API, one checkout and one deployment. The differences between them are data, not forks.",
      role: "Sole engineer — schema through storefront",
      period: "2025 – 2026",
      scope: "10 storefronts · 1 checkout · 1 API",
      metrics: [
        { value: "10", label: "storefronts on one deployment" },
        { value: "1", label: "checkout implementation" },
        { value: "60+", label: "REST endpoints behind them" },
      ],
      sections: [
        {
          h: "The problem with ten shops",
          p: "The obvious build is ten projects sharing a component library. That version works for about a month: the tenth shop needs a field the first nine do not have, someone patches checkout in one repo, and now there are ten subtly different checkouts to keep correct. So the storefront became one application that reads its identity — theme, catalogue, delivery rules, copy — at runtime.",
        },
        {
          h: "What is actually different per shop",
          list: [
            "A theme record: palette, typography scale, hero treatment.",
            "A catalogue scoped by store, with variants priced per store.",
            "Delivery zones and fees, since a shop two governorates away cannot inherit the first one’s rates.",
            "Coupons, scoped so a code from one storefront cannot be spent in another.",
          ],
        },
        {
          h: "The order pipeline",
          p: "Cart, address, delivery window, payment, fulfilment. Each step is a state on the order rather than a screen in a wizard, so an order abandoned at the address step is a real record an operator can see — not a gap in the funnel with nothing behind it. Cancellation is a transition with its own guard, which is what keeps a delivered order from being cancelled out from under the driver.",
        },
        {
          h: "What I would change",
          p: "Variant pricing is denormalised onto the product for read speed and reconciled on write. It is fast and it is fiddly; a materialised view would have been the calmer choice once the catalogue passed a few thousand rows.",
        },
      ],
      stack: ["React 19", "Redux Toolkit", "Vite", "Express", "MongoDB", "Mongoose", "JWT"],
    },
  },
  {
    id: "work-phone",
    kind: "phone",
    col: 6,
    w: 3,
    row: 7,
    h: 3,
    outlined: true,
    caption: "Storefront, mobile",
  },
  {
    id: "work-features",
    kind: "templates",
    col: 9,
    w: 4,
    row: 7,
    h: 3,
    bg: "var(--c-lavender)",
    caption: "What the platform covers",
  },

  /* --- Admin dashboard --- */
  {
    id: "work-admin",
    kind: "prose",
    col: 1,
    w: 4,
    row: 10,
    h: 3,
    bg: "var(--c-forest)",
    onDark: true,
    title: "Admin Dashboard",
    text: "The screen the shop is actually run from. Sortable, selectable tables with bulk actions, six light and dark themes, and the loading, empty and error states a real operator hits.",
    caption: "React · Vite · Tailwind",
    detail: {
      summary:
        "An internal tool someone stares at for eight hours a day. That constraint drove almost every decision in it — density, keyboard access, and never leaving the operator guessing what the screen is doing.",
      role: "Sole engineer",
      period: "2025 – 2026",
      scope: "Orders, catalogue, customers, coupons",
      metrics: [
        { value: "6", label: "light and dark themes" },
        { value: "4", label: "states rendered per view" },
      ],
      sections: [
        {
          h: "Every view has four states, not one",
          p: "Loading, empty, error, and content. The empty state is the one that gets skipped, and it is the one a new operator sees first — a table that renders nothing on their first day looks broken rather than new. Each one is written, not inherited from a spinner wrapper.",
        },
        {
          h: "Tables that can be driven from the keyboard",
          list: [
            "Column headers are buttons: sort direction is announced, not just drawn as an arrow.",
            "Selection is a roving focus with shift-range support, so a bulk action does not need a mouse.",
            "Bulk actions confirm with the count and the operation, because cancelling forty orders and cancelling one should not look alike.",
          ],
        },
        {
          h: "Six themes, one token layer",
          p: "The themes are token sets, not stylesheets. A theme swaps around forty custom properties; nothing in the component tree knows which one is active. That is also why adding a seventh took an afternoon rather than a sprint.",
        },
        {
          h: "The bug worth remembering",
          p: "A single stale 401 on any background request tore the admin session down, so an operator could be logged out mid-edit by a poll they never saw. The fix was to stop treating every 401 as a session death: only the refresh endpoint’s rejection ends a session, and everything else retries once behind it.",
        },
      ],
      stack: ["React", "Vite", "Tailwind", "Recharts", "React Router"],
    },
  },
  {
    id: "work-table",
    kind: "table",
    col: 5,
    w: 4,
    row: 10,
    h: 3,
    outlined: true,
    caption: "Orders — sortable, selectable, bulk actions",
  },
  {
    id: "work-chart",
    kind: "chart",
    col: 9,
    w: 4,
    row: 10,
    h: 3,
    outlined: true,
    caption: "Revenue over time, dashboard home",
  },

  /* --- API & data --- */
  {
    id: "work-palette",
    kind: "palette",
    col: 1,
    w: 3,
    row: 13,
    h: 2,
    outlined: true,
    caption: "Design tokens — click a swatch to copy",
  },
  {
    id: "work-api",
    kind: "prose",
    col: 4,
    w: 4,
    row: 13,
    h: 2,
    bg: "var(--c-navy)",
    onDark: true,
    title: "API & Data",
    text: "JWT sessions, roles read from the database rather than the token, and schemas that validate before anything is written.",
    caption: "Node · Express · Mongoose",
    detail: {
      summary:
        "One API behind every storefront and the dashboard. Roughly sixty endpoints, all of them assuming the caller is lying about who they are until the database says otherwise.",
      role: "Sole engineer",
      period: "2025 – 2026",
      scope: "60+ endpoints · role-based access",
      metrics: [
        { value: "60+", label: "REST endpoints" },
        { value: "12", label: "apps in the monorepo" },
      ],
      sections: [
        {
          h: "Roles come from the database, not the token",
          p: "A JWT is a snapshot of who you were when it was issued. Reading the role out of its claims means a demoted admin keeps admin rights until their token expires, and a blocked account keeps shopping. The token proves identity; every authorisation check re-reads the account. It costs a lookup per request and removes an entire class of bug.",
        },
        {
          h: "Validation happens before the write, not after",
          list: [
            "Schema-level validation on the model, so a bad document cannot be written by any path.",
            "Request validation at the edge, so the caller gets a useful 400 instead of a 500 from the driver.",
            "Both, deliberately — the edge is for error messages, the schema is for guarantees.",
          ],
        },
        {
          h: "Guarded destructive routes",
          p: "Deleting a category with products under it is not a delete; it is a decision about what happens to those products. Routes like that refuse rather than cascade, and return what is blocking them, so the caller can act on it.",
        },
        {
          h: "The bug worth remembering",
          p: "A blocked account could still sign in: the block was checked on the routes but not on the login path itself, so the account got a valid token and only hit the wall later. Fixed where sessions are minted rather than at each of the places it surfaced.",
        },
      ],
      stack: ["Node", "Express", "MongoDB", "Mongoose", "JWT", "Postman"],
    },
  },
  {
    id: "work-endpoints",
    kind: "endpoints",
    col: 8,
    w: 5,
    row: 13,
    h: 2,
    outlined: true,
    caption: "A slice of the surface",
  },

  /* --- Live, and visitable ---
     Generated from `liveSites` rather than written out, so a project is added
     in one place. Each tile is a link end to end; see Card.jsx. */
  {
    id: "work-live",
    kind: "prose",
    col: 1,
    w: 12,
    row: 15,
    h: 1,
    title: "Live, and running right here",
    text: "Tap a screen to open it inside this page — at desktop, tablet or phone width.",
  },
  ...band("product", 16),

  {
    id: "work-shops",
    kind: "prose",
    col: 1,
    w: 12,
    row: 19,
    h: 1,
    title: "Three of the ten shops",
    text: "Different catalogue, different theme, different delivery rules — one API and one checkout underneath all of them.",
  },
  ...band("storefront", 20),
];

/* -------------------------------------------------------------------------- */
/* Achievements                                                               */
/*                                                                            */
/* ── EDIT ME ──                                                              */
/* The LOYAC copy below is my best reading of what you told me; correct the   */
/* wording, and add anything else worth listing (awards, certifications,      */
/* competitions) as another card in this array.                               */
/* -------------------------------------------------------------------------- */

const achievements = [
  {
    id: "ach-folder",
    kind: "folder",
    col: 1,
    w: 3,
    row: 1,
    h: 2,
    pills: ["Achievements", "Scholarship", "Milestones"],
  },
  {
    id: "ach-intro",
    kind: "prose",
    col: 4,
    w: 5,
    row: 1,
    h: 2,
    bg: "var(--c-lime)",
    title: "The things I'd put on a first page.",
    text: "A scholarship that paid for the degree, a degree that ended in a best-project award, and a platform I built at every layer of the stack.",
    caption: "Overview",
  },
  {
    id: "ach-degree",
    kind: "degree",
    col: 9,
    w: 4,
    row: 1,
    h: 2,
    bg: "var(--c-cream)",
    /* AUK logo, from public/. BASE_URL rather than a bare "/" so the path
       still resolves if the site is deployed to a subpath. */
    image: `${import.meta.env.BASE_URL}logo.jpg`,
    title: "B.Sc. Computer Engineering",
    school: "American University of Kuwait",
    /* `href` makes the whole tile a link; see Card.jsx. */
    href: "https://www.auk.edu.kw/media-hub/news/auk-graduates-class-of-2025",
    hrefLabel:
      "B.Sc. Computer Engineering, American University of Kuwait — read AUK's class of 2025 announcement (opens in a new tab)",
    caption: "Graduated · Class of 2025",
  },
  {
    id: "ach-award",
    /* Its own card kind, not a prose card with a colour: this is the headline
       of the section and the only card on the page built to carry one. */
    kind: "award",
    col: 1,
    w: 12,
    row: 3,
    h: 3,
    onDark: true,
    eyebrow: "Award · Graduating class",
    meta: [
      { label: "Institution", value: "American University of Kuwait" },
      { label: "Programme", value: "B.Sc. Computer Engineering" },
      { label: "Standing", value: "First in class" },
    ],
    title: "Best Graduation Project",
    /* ── EDIT ME ── Name the project and the year if you want them on the
       page; as written the line stands on its own without either. */
    text: "My final-year project was named the best in my graduating class at the American University of Kuwait.",
    /* No caption: the eyebrow above the title already says what this is, and a
       second label at the foot only pushed the composition off centre. */
    detail: {
      summary:
        "Named best graduation project of my class at the American University of Kuwait — judged on the engineering, the demonstration, and the defence of the decisions behind it.",
      role: "Project lead",
      scope: "Final-year capstone",
      sections: [
        {
          h: "What was being judged",
          p: "Not the demo. The panel spent most of its time on why each decision was made and what the alternatives cost — which is the part of engineering that does not photograph well and matters most.",
        },
        {
          h: "What I took from it",
          p: "That a system you can explain end to end beats a bigger one you can only demonstrate. Everything since has been built the same way: no layer I only half understand.",
        },
      ],
    },
  },
  {
    id: "ach-loyac",
    kind: "loyac",
    col: 1,
    w: 8,
    /* The mark sits beside the citation, so this card wants width rather than
       height — at h:3 the logo floats in a half-empty box. */
    row: 6,
    h: 2,
    outlined: true,
    title: "LOYAC Scholarship",
    text: "Recipient of the LOYAC scholarship — support from the Lothan Youth Achievement Center that backed my computer engineering studies.",
    caption: "Scholarship · LOYAC",
    detail: {
      summary:
        "The Lothan Youth Achievement Center backed my computer engineering degree. It is the reason there was a degree to finish.",
      scope: "Undergraduate scholarship",
      sections: [
        {
          h: "What it covered",
          p: "Tuition support across my computer engineering studies at the American University of Kuwait, through LOYAC’s education programme.",
        },
        {
          h: "Why it is on this page",
          p: "A portfolio is usually a list of things you did on your own. This one was not, and leaving it off would be a tidier story than the true one.",
        },
      ],
    },
  },
  {
    id: "ach-metrics",
    kind: "metrics",
    col: 9,
    w: 4,
    row: 6,
    h: 2,
    outlined: true,
    metrics: [
      { value: "12", label: "apps in the monorepo" },
      { value: "60+", label: "REST endpoints" },
    ],
    caption: "The platform, by the numbers",
  },
  {
    id: "ach-shipped",
    kind: "prose",
    col: 1,
    w: 4,
    row: 8,
    h: 2,
    bg: "var(--c-vermilion)",
    onDark: true,
    title: "Built end to end",
    text: "The platform runs on code I wrote at every layer — schema, API, dashboard and storefront. No handoffs, and no part of it I only half understand.",
  },
  {
    id: "ach-debug",
    kind: "prose",
    col: 5,
    w: 4,
    row: 8,
    h: 2,
    bg: "var(--c-forest)",
    onDark: true,
    title: "Bugs closed at the cause",
    text: "An admin session that dropped on a single stale 401. A blocked account that could still sign in. Both fixed in the layer that owned them, not where they surfaced.",
    detail: {
      summary:
        "Two bugs I keep coming back to, because both had an obvious fix at the place they showed up and a correct fix one layer down.",
      sections: [
        {
          h: "The session that dropped on a stale 401",
          p: "Symptom: admins were being logged out mid-edit, seemingly at random. The obvious fix is to stop logging out on 401. The actual cause was treating every 401 as proof the session had ended — including one from a background poll holding a token that had simply raced a refresh. Only the refresh endpoint can end a session now; everything else queues behind one refresh and retries once.",
        },
        {
          h: "The blocked account that could still sign in",
          p: "Symptom: a blocked customer still reached the storefront. The obvious fix is another guard on the storefront routes. The actual cause was that blocking was enforced everywhere except where tokens are minted, so the account was issued a perfectly valid session. One check, in the one place sessions are created.",
        },
        {
          h: "The pattern",
          p: "Both fixes are two lines. Finding which two lines took a day each. The tell in both cases was the same: the symptom appeared in several unrelated places at once, which almost always means the fix belongs somewhere none of them are.",
        },
      ],
    },
  },
  {
    id: "ach-a11y",
    kind: "prose",
    col: 9,
    w: 4,
    row: 8,
    h: 2,
    bg: "var(--c-navy)",
    onDark: true,
    title: "Accessible by default",
    text: "Status is never colour alone. Tables sort from the keyboard. Dialogs return focus. Every animation stops under reduced motion.",
  },
];

/* -------------------------------------------------------------------------- */
/* Toolbox                                                                    */
/* -------------------------------------------------------------------------- */

const toolbox = [
  {
    id: "tool-folder",
    kind: "folder",
    col: 1,
    w: 3,
    row: 1,
    h: 2,
    pills: ["Toolbox"],
  },
  {
    id: "tool-languages",
    kind: "stack",
    col: 4,
    w: 5,
    row: 1,
    h: 2,
    bg: "var(--c-lime)",
    title: "Languages",
    groups: [{ items: ["JavaScript", "TypeScript", "HTML", "CSS", "SQL", "C"] }],
  },
  {
    id: "tool-mark",
    kind: "monogram",
    col: 9,
    w: 4,
    row: 1,
    h: 2,
    outlined: true,
    caption: "Personal mark",
  },
  {
    id: "tool-frontend",
    kind: "stack",
    col: 1,
    w: 4,
    row: 3,
    h: 2,
    bg: "var(--c-lavender)",
    title: "Front end",
    groups: [{ items: ["React", "Vite", "Redux Toolkit", "Tailwind", "Recharts"] }],
  },
  {
    id: "tool-backend",
    kind: "stack",
    col: 5,
    w: 4,
    row: 3,
    h: 2,
    bg: "var(--c-mint)",
    title: "Back end",
    groups: [{ items: ["Node", "Express", "MongoDB", "Mongoose", "REST"] }],
  },
  {
    id: "tool-tools",
    kind: "stack",
    col: 9,
    w: 4,
    row: 3,
    h: 2,
    bg: "var(--c-plumb)",
    title: "Tooling",
    groups: [{ items: ["Git", "Puppeteer", "ESLint", "Postman", "Figma"] }],
  },
  {
    id: "tool-learning",
    kind: "prose",
    col: 1,
    w: 6,
    row: 5,
    h: 2,
    bg: "var(--c-navy)",
    onDark: true,
    title: "Currently learning",
    text: "Testing strategies that pay for themselves, database indexing beyond the obvious, and how to keep a monorepo pleasant as it grows past a dozen apps.",
  },
  {
    id: "tool-contact",
    kind: "prose",
    col: 7,
    w: 6,
    row: 5,
    h: 2,
    outlined: true,
    title: "Open to work",
    text: "Looking for full-stack or front-end engineering roles. The fastest way to reach me is email — I answer everything.",
    link: { label: profile.email, href: `mailto:${profile.email}` },
  },
];

/**
 * Panel per tab, keyed by tab id.
 *
 * Adding a section is two steps: push an entry onto `tabs` above, and add an
 * array of cards here under the same key.
 *
 * The per-project deep-dives that used to be their own tabs are folded into
 * `work`. Card kinds they used and nothing currently does — `code`, `wash`,
 * `themes`, `cta`, `stickers`, `lockup` — are still implemented in
 * CardBodies.jsx and wired up in Card.jsx, so any of them can be dropped back
 * in as one more entry in a panel array.
 */
export const panels = { about, work, achievements, toolbox };
