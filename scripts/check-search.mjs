/**
 * Checks for the search layer — `npm run check`.
 *
 * The palette is the one part of this site with logic worth being wrong about:
 * everything else is markup and CSS you can see, while a ranking function fails
 * quietly and plausibly. So the matcher and the derived index get assertions,
 * and the rest of the app doesn't.
 *
 * Node's own runner, no test framework: three dependencies to check two pure
 * modules would be the wrong trade for a portfolio.
 *
 *   node scripts/check-search.mjs
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { fuzzyMatch, rank, segment } from "../src/lib/fuzzy.js";

let failures = 0;

function ok(label, pass, extra = "") {
  if (!pass) failures++;
  console.log(`${pass ? "  ok  " : " FAIL "} ${label}${extra ? `  → ${extra}` : ""}`);
}

/* -------------------------------------------------------------------------- */
console.log("\nmatcher");

ok("exact substring matches", Boolean(fuzzyMatch("admin", "Admin Dashboard")));
ok("initialism matches", Boolean(fuzzyMatch("rtk", "Redux Toolkit")));
ok("gapped query matches", Boolean(fuzzyMatch("adm dash", "Admin Dashboard")));
ok("non-subsequence rejects", fuzzyMatch("zzz", "Admin Dashboard") === null);
ok("query longer than haystack rejects", fuzzyMatch("dashboarding", "Admin") === null);
ok("empty query is neutral", fuzzyMatch("", "anything").score === 0);

/* -------------------------------------------------------------------------- */
console.log("\nscoring");

const early = fuzzyMatch("api", "API & Data").score;
const late = fuzzyMatch("api", "a pipeline that runs from cart to fulfilment").score;
ok("a hit near the front outranks one buried in prose", early > late, `${early.toFixed(1)} > ${late.toFixed(1)}`);

const solid = fuzzyMatch("order", "Order pipeline").score;
const spread = fuzzyMatch("order", "Operators reduce every risk")?.score ?? -Infinity;
ok("contiguous outranks scattered", solid > spread, `${solid.toFixed(1)} > ${spread.toFixed(1)}`);

/* -------------------------------------------------------------------------- */
console.log("\nhighlight ranges");

const hit = fuzzyMatch("dash", "Admin Dashboard");
const parts = segment("Admin Dashboard", hit.ranges);
const marked = parts.filter((p) => p.hit).map((p) => p.text).join("");

ok("segments reassemble the original", parts.map((p) => p.text).join("") === "Admin Dashboard");
// The regression this exists for: a greedy forward-only scan marks the d of
// "Admin" plus "ash" of "Dashboard", which is a valid subsequence and a
// nonsense highlight. See the backward pass in fuzzyMatch.
ok("the match is pulled tight, not left greedy", marked === "Dash", marked);

/* -------------------------------------------------------------------------- */
console.log("\nindex");

// content.js reads import.meta.env.BASE_URL, which only Vite defines — so the
// two modules are rewritten into a temp dir and imported from there.
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-check-"));
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

fs.writeFileSync(
  path.join(dir, "content.js"),
  fs
    .readFileSync(path.join(root, "src/data/content.js"), "utf8")
    .replace(/import\.meta\.env\.BASE_URL/g, '"/"'),
);

fs.writeFileSync(
  path.join(dir, "searchIndex.js"),
  fs
    .readFileSync(path.join(root, "src/lib/searchIndex.js"), "utf8")
    .replace('from "../data/content"', 'from "./content.js"'),
);

const { buildIndex } = await import(pathToFileURL(path.join(dir, "searchIndex.js")).href);
const entries = buildIndex();

const top = (query) => rank(query, entries, { limit: 4 })[0]?.entry.id ?? "(nothing)";
const finds = (query, id) => ok(`"${query}"`, top(query) === id, top(query));

finds("commerce", "card:work-commerce");
finds("admin dash", "card:work-admin");
finds("jwt", "card:work-api");
finds("scholarship", "card:ach-loyac");
finds("beshara", "card:work-beshara");
finds("public authority", "card:work-pai");
finds("toolbox", "section:toolbox");
finds("orders table", "card:work-table");
// "Mongoose" is a chip on the Back end card and only prose on the API card, so
// the chip wins — the right answer for a bare technology name.
finds("mongoose", "card:tool-backend");

ok("gibberish matches nothing", rank("qzxwv", entries).length === 0);

const malformed = entries.filter((e) => !e.title || !e.group || !e.tab || !e.fields);
ok(
  `all ${entries.length} entries carry the fields the palette renders`,
  malformed.length === 0,
  malformed.map((e) => e.id).join(", "),
);

fs.rmSync(dir, { recursive: true, force: true });

console.log(failures === 0 ? "\nAll checks passed.\n" : `\n${failures} check(s) failed.\n`);
process.exit(failures === 0 ? 0 : 1);
