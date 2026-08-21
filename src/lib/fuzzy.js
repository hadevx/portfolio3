/**
 * Subsequence fuzzy matcher with positional scoring.
 *
 * Why not `includes()`: "adm dash" should find "Admin Dashboard" and "rtk"
 * should find "Redux Toolkit". A substring test finds neither. Why not a
 * dependency: the whole matcher is sixty lines and shipping a search library
 * to rank forty static strings is more bytes than the strings.
 *
 * The scoring is the interesting part. A subsequence match alone is far too
 * permissive — "sql" matches "**S**tate**q**ue... " nonsense in a long
 * paragraph — so the score rewards *where* the characters landed:
 *
 *   • consecutive runs compound, so a real substring always outranks a
 *     scattered match, and the longer the run the steeper the reward;
 *   • a character starting a word beats one mid-word, which is what makes
 *     initialisms ("rtk" → **R**edux **T**ool**k**it) rank highly;
 *   • gaps cost, and a match that starts late in the string costs a little,
 *     so "api" prefers "API & Data" to "...validates before anything".
 *
 * Returns `null` for a non-match, otherwise `{ score, ranges }` — the ranges
 * are [start, end) index pairs so the UI can bold exactly what matched.
 */

const START_OF_WORD = /[\s\-_/·.,:&(]/;

export function fuzzyMatch(query, text) {
  if (!query) return { score: 0, ranges: [] };
  if (!text) return null;

  const q = query.toLowerCase();
  const t = text.toLowerCase();

  // Cheap reject: the common case in a live-typing search is "no match".
  if (q.length > t.length) return null;

  // Spaces in the query mean "and then, later" rather than a literal character,
  // so "adm dash" works against strings that don't contain that exact spacing.
  const needles = [...q].filter((ch) => ch !== " ");
  if (needles.length === 0) return { score: 0, ranges: [] };

  /*
   * Two passes, and the second one is the reason the highlights are right.
   *
   * A single greedy left-to-right scan takes the first occurrence of every
   * character, so "dash" against "Admin Dashboard" matches the d of *Admin*
   * and then "ash" from Dashboard — a correct subsequence, a nonsense
   * highlight, and a score that punishes the gap the match didn't need to
   * leave.
   *
   * So: scan forward only to learn the earliest index the match can *end* at,
   * then scan backward from there, taking the rightmost valid position for each
   * character. That pulls the whole match as tight as it will go — "Dash", in
   * one piece. Bounding the backward pass by the forward pass's end matters: an
   * unbounded one would happily drag the match to the last occurrence in the
   * string and undo the fix in the other direction.
   *
   * Not exhaustive — a much better match starting later in the string is still
   * missed — but that costs a full dynamic-programming pass to find, and this
   * is ranking forty short strings, not a codebase.
   */
  let cursor = 0;
  for (const ch of needles) {
    const found = t.indexOf(ch, cursor);
    if (found === -1) return null;
    cursor = found + 1;
  }

  const hits = new Array(needles.length);
  let limit = cursor - 1; // the end index the forward pass settled on

  for (let i = needles.length - 1; i >= 0; i--) {
    const found = t.lastIndexOf(needles[i], limit);
    hits[i] = found;
    limit = found - 1;
  }

  let score = 0;
  let run = 0;

  for (let i = 0; i < hits.length; i++) {
    const at = hits[i];
    const consecutive = i > 0 && at === hits[i - 1] + 1;

    // A run of n consecutive characters is worth more than n isolated ones,
    // which is what keeps whole-word matches at the top.
    run = consecutive ? run + 1 : 0;
    score += 6 + run * 8;

    const prev = at > 0 ? text[at - 1] : "";
    if (at === 0) score += 18; // matched the very first character
    else if (START_OF_WORD.test(prev)) score += 12; // start of a word
    else if (prev === prev.toLowerCase() && text[at] !== text[at].toLowerCase()) {
      score += 8; // camelCase boundary
    }

    if (!consecutive && i > 0) score -= Math.min(hits[i] - hits[i - 1], 8);
  }

  // Prefer matches concentrated near the front, and prefer shorter haystacks
  // when two otherwise score alike — a hit in a four-word title is a better
  // answer than the same hit buried in a paragraph.
  score -= Math.min(hits[0], 20) * 0.4;
  score -= Math.min(text.length / 24, 6);

  return { score, ranges: toRanges(hits) };
}

/** Collapse sorted indices into contiguous [start, end) pairs. */
function toRanges(hits) {
  const ranges = [];
  let start = hits[0];
  let end = hits[0] + 1;

  for (let i = 1; i < hits.length; i++) {
    if (hits[i] === end) {
      end = hits[i] + 1;
    } else {
      ranges.push([start, end]);
      start = hits[i];
      end = hits[i] + 1;
    }
  }

  ranges.push([start, end]);
  return ranges;
}

/**
 * Rank a list of entries against a query.
 *
 * Each entry declares weighted `fields`: a hit in the title counts for more
 * than the same hit in the body copy, so the ranking reflects what the field
 * *is* and not just how well the characters lined up. Only the best-scoring
 * field contributes, but ranges are kept per field so every field can render
 * its own highlights.
 */
export function rank(query, entries, { limit = 12 } = {}) {
  if (!query.trim()) return entries.slice(0, limit).map((entry) => ({ entry, marks: {} }));

  const scored = [];

  for (const entry of entries) {
    let best = -Infinity;
    const marks = {};

    for (const [field, weight] of Object.entries(entry.fields)) {
      const value = entry[field];
      if (!value) continue;

      const hit = fuzzyMatch(query, value);
      if (!hit) continue;

      marks[field] = hit.ranges;
      best = Math.max(best, hit.score * weight);
    }

    if (best === -Infinity) continue;
    scored.push({ entry, marks, score: best + (entry.boost ?? 0) });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit);
}

/**
 * Split a string into `{ text, hit }` chunks from a list of ranges, so the
 * caller can render highlights without dangerously setting inner HTML.
 */
export function segment(text, ranges) {
  if (!ranges?.length) return [{ text, hit: false }];

  const out = [];
  let cursor = 0;

  for (const [start, end] of ranges) {
    if (start > cursor) out.push({ text: text.slice(cursor, start), hit: false });
    out.push({ text: text.slice(start, end), hit: true });
    cursor = end;
  }

  if (cursor < text.length) out.push({ text: text.slice(cursor), hit: false });
  return out;
}
