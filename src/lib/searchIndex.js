import { panels, tabs } from "../data/content";

/**
 * The command palette's corpus, derived from the content rather than written
 * out beside it.
 *
 * This is the point: `content.js` stays the single place anything is authored.
 * Adding a card to a panel makes it findable, and there is no second list to
 * forget to update — the failure mode of a hand-maintained index is a search
 * that quietly can't find your newest work.
 */

/** Kinds whose bodies are pure artwork — indexing them adds noise, not answers. */
const DECORATIVE = new Set(["folder", "wash", "monogram", "badge", "lockup", "stickers"]);

/** Extra search terms per card kind, so a visitor can find a thing by what it
 *  *is* rather than only by the words printed on it. */
const KIND_TERMS = {
  chart: "chart graph revenue analytics recharts dashboard",
  table: "table orders data grid sortable bulk actions",
  endpoints: "api rest endpoints routes http express",
  palette: "colours colors palette swatches design tokens",
  themes: "themes dark light theming",
  phone: "mobile responsive storefront ui screen",
  templates: "features catalogue coupons delivery customers",
  code: "code snippet source",
  experience: "experience employment job work history career employer company",
  degree: "degree university graduation education auk class of 2025 ceremony",
  site: "live site deployed website url visit launched production",
  award: "award prize best graduation project first in class honour",
  loyac: "loyac scholarship award funding",
  metrics: "numbers metrics stats figures",
  stack: "stack technologies tools skills",
  circuit: "computer engineering hardware systems",
};

/** Relative weights per field. A hit in a title is worth roughly three times
 *  the same hit in body copy; see `rank` in fuzzy.js. */
const FIELDS = { title: 1.6, subtitle: 1.0, keywords: 1.15, body: 0.55 };

function clip(text, max = 96) {
  if (!text) return "";
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1).trimEnd()}…` : flat;
}

/** Cards are content objects of many shapes; pull a sensible label out of each. */
function labelFor(card) {
  if (card.title) return card.title;
  if (card.school) return card.school;
  if (card.caption) return card.caption;
  if (card.pills?.length) return card.pills[0];
  return card.kind.replace(/^\w/, (c) => c.toUpperCase());
}

export function buildIndex() {
  const entries = [];

  for (const tab of tabs) {
    entries.push({
      id: `section:${tab.id}`,
      type: "section",
      tab: tab.id,
      group: "Sections",
      title: tab.label,
      subtitle: `${panels[tab.id]?.length ?? 0} cards`,
      keywords: `section panel tab ${tab.id}`,
      // Sections are navigation, and navigation should sit above the individual
      // cards it contains when both match equally well.
      boost: 40,
      fields: FIELDS,
    });
  }

  for (const [tabId, cards] of Object.entries(panels)) {
    const tabLabel = tabs.find((t) => t.id === tabId)?.label ?? tabId;

    for (const card of cards) {
      if (DECORATIVE.has(card.kind)) continue;

      const chips = card.groups?.flatMap((g) => g.items) ?? [];
      // A live project carries its domain and feature tags; both are things a
      // visitor might type.
      const site = card.site ? [card.site.domain, ...(card.site.tags ?? [])] : [];
      // An employer carries its initials and its particulars (department,
      // sector) — "PAI" or "electricity lab" should find the card even though
      // the body text is clipped before it gets that far.
      const employer = card.kind === "experience"
        ? [card.monogram, ...(card.meta ?? []).map((m) => m.value)].filter(Boolean)
        : [];

      entries.push({
        id: `card:${card.id}`,
        type: "card",
        tab: tabId,
        cardId: card.id,
        group: tabLabel,
        title: labelFor(card),
        subtitle: card.caption && card.caption !== card.title ? card.caption : tabLabel,
        body: clip(card.text || card.detail?.summary || chips.join(" · "), 120),
        keywords: [KIND_TERMS[card.kind] ?? card.kind, ...chips, ...site, ...employer].join(" "),
        // A card with a written case study is a better destination than one
        // that only has a caption.
        boost: card.detail ? 12 : 0,
        fields: FIELDS,
      });
    }
  }

  return entries;
}
