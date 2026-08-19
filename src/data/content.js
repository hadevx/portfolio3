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
  lines: ["Computer engineer, software developer.", "I build things for the web, end to end."],
  location: "Remote · open to work",
  email: "hn98q8@gmail.com",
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
    bg: "var(--c-periwinkle)",
    tabColor: "var(--c-periwinkle-tab)",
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
    link: { label: "Get in touch", href: "mailto:hn98q8@gmail.com" },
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
    link: { label: "Read the notes", href: "#writing" },
  },
];

/* -------------------------------------------------------------------------- */
/* Work — every project in one panel                                          */
/*                                                                            */
/* One summary card per project rather than a tab each, so the whole body of  */
/* work is readable in a single pass. The supporting cards are the artefacts  */
/* worth seeing — a screen, a table, a chart — not a full feature list.       */
/* -------------------------------------------------------------------------- */

const work = [
  {
    id: "work-folder",
    kind: "folder",
    col: 1,
    w: 3,
    row: 1,
    h: 2,
    bg: "var(--c-periwinkle)",
    tabColor: "var(--c-periwinkle-tab)",
    pills: ["Work", "3 builds", "2025–2026"],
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

  /* --- Commerce platform --- */
  {
    id: "work-commerce",
    kind: "prose",
    col: 1,
    w: 5,
    row: 3,
    h: 3,
    bg: "var(--c-vermilion)",
    onDark: true,
    title: "Commerce Platform",
    text: "Ten themed storefronts on one API and one checkout: a product catalogue with variants, coupons and discounts, delivery zones, and an order pipeline that runs from cart through to fulfilment.",
    caption: "React · Redux Toolkit · Express · MongoDB",
  },
  {
    id: "work-phone",
    kind: "phone",
    col: 6,
    w: 3,
    row: 3,
    h: 3,
    outlined: true,
    caption: "Storefront, mobile",
  },
  {
    id: "work-features",
    kind: "templates",
    col: 9,
    w: 4,
    row: 3,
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
    row: 6,
    h: 3,
    bg: "var(--c-forest)",
    onDark: true,
    title: "Admin Dashboard",
    text: "The screen the shop is actually run from. Sortable, selectable tables with bulk actions, six light and dark themes, and the loading, empty and error states a real operator hits.",
    caption: "React · Vite · Tailwind",
  },
  {
    id: "work-table",
    kind: "table",
    col: 5,
    w: 4,
    row: 6,
    h: 3,
    outlined: true,
    caption: "Orders — sortable, selectable, bulk actions",
  },
  {
    id: "work-chart",
    kind: "chart",
    col: 9,
    w: 4,
    row: 6,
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
    row: 9,
    h: 2,
    outlined: true,
    caption: "Design tokens — click a swatch to copy",
  },
  {
    id: "work-api",
    kind: "prose",
    col: 4,
    w: 4,
    row: 9,
    h: 2,
    bg: "var(--c-navy)",
    onDark: true,
    title: "API & Data",
    text: "JWT sessions, roles read from the database rather than the token, and schemas that validate before anything is written.",
    caption: "Node · Express · Mongoose",
  },
  {
    id: "work-endpoints",
    kind: "endpoints",
    col: 8,
    w: 5,
    row: 9,
    h: 2,
    outlined: true,
    caption: "A slice of the surface",
  },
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
    bg: "var(--c-periwinkle)",
    tabColor: "var(--c-periwinkle-tab)",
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
    text: "A scholarship that paid for the degree, a degree that taught me to think in systems, and a platform I built at every layer of the stack.",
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
    caption: "Graduated",
  },
  {
    id: "ach-loyac",
    kind: "loyac",
    col: 1,
    w: 8,
    /* The mark sits beside the citation, so this card wants width rather than
       height — at h:3 the logo floats in a half-empty box. */
    row: 3,
    h: 2,
    outlined: true,
    title: "LOYAC Scholarship",
    text: "Recipient of the LOYAC scholarship — support from the Lothan Youth Achievement Center that backed my computer engineering studies.",
    caption: "Scholarship · LOYAC",
  },
  {
    id: "ach-metrics",
    kind: "metrics",
    col: 9,
    w: 4,
    row: 3,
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
    row: 5,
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
    row: 5,
    h: 2,
    bg: "var(--c-forest)",
    onDark: true,
    title: "Bugs closed at the cause",
    text: "An admin session that dropped on a single stale 401. A blocked account that could still sign in. Both fixed in the layer that owned them, not where they surfaced.",
  },
  {
    id: "ach-a11y",
    kind: "prose",
    col: 9,
    w: 4,
    row: 5,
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
    bg: "var(--c-periwinkle)",
    tabColor: "var(--c-periwinkle-tab)",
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
    link: { label: "hn98q8@gmail.com", href: "mailto:hn98q8@gmail.com" },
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
