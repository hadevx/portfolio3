/**
 * Preview screenshots for the live-project cards — `npm run shots`.
 *
 * Static images rather than iframes in the grid: six live third-party pages
 * loading behind a tab nobody has opened is exactly what makes a portfolio feel
 * heavy. The real sites are still one tap away — clicking a tile opens it in an
 * iframe inside the page (see SitePreview.jsx). This is only the thumbnail.
 *
 * The cost of a picture is that it goes stale, so re-capturing is one command.
 * The site list comes from `liveSites` in content.js, so adding a project to
 * the page is all it takes to have it captured.
 *
 *   npm run shots               capture every site
 *   npm run shots -- verso      only sites whose id, name or domain matches
 *
 * ── Why the DevTools protocol rather than `--screenshot` ──────────────────
 * Two things the CLI flag cannot do, and both matter here:
 *
 *   1. JPEG. `--screenshot` only writes PNG, and PNG is the wrong codec for a
 *      photograph — the two storefronts full of product shots came out at
 *      ~345 KB each as PNG, more than the other four put together.
 *   2. Knowing when the page is ready. `--virtual-time-budget` is a guess;
 *      `Page.loadEventFired` plus a settle delay is an answer, which matters
 *      because every one of these sites renders on the client.
 *
 * It needs no dependency: Node 22 ships a global WebSocket, and Chrome speaks
 * the protocol over one.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/**
 * iPad Pro 11" in landscape, in logical points.
 *
 * Not an arbitrary crop: the cards present these inside an iPad mockup, so
 * capturing at the device's real viewport means the screen fills the bezel
 * exactly with nothing cropped — and the sites lay themselves out the way they
 * actually would on that device.
 */
const WIDTH = 1194;
const HEIGHT = 834;

/** The tile shows the screen about 300px wide, so 1194 logical pixels is
 *  already three times what it can display. No need to rasterise at 2×. */
const SCALE = 1;
const QUALITY = 82;

/** How long to let a client-rendered page settle after its load event. */
const SETTLE_MS = 4500;

/** Give up waiting for a load event rather than hanging the whole run. */
const LOAD_TIMEOUT_MS = 30000;

const PORT = 9333;

const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findChrome() {
  const found = CANDIDATES.find((p) => fs.existsSync(p));
  if (!found) {
    console.error(
      "Could not find Chrome or Edge. Set CHROME_PATH to the executable and try again.",
    );
    process.exit(1);
  }
  return found;
}

/** content.js reads import.meta.env.BASE_URL, which only Vite defines. */
async function loadSites() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-shots-"));
  const file = path.join(dir, "content.js");
  fs.writeFileSync(
    file,
    fs
      .readFileSync(path.join(root, "src/data/content.js"), "utf8")
      .replace(/import\.meta\.env\.BASE_URL/g, '"/"'),
  );
  const mod = await import(pathToFileURL(file).href);
  fs.rmSync(dir, { recursive: true, force: true });
  return mod.liveSites ?? [];
}

/** Chrome takes a moment to open the port; poll rather than guess. */
async function waitForDebugger() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const targets = await res.json();
      const page = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch {
      /* not up yet */
    }
    await sleep(250);
  }
  throw new Error(`Chrome never opened a debugger on port ${PORT}`);
}

/** Minimal CDP client over the page-level socket — no sessions to juggle. */
function connect(url) {
  const ws = new WebSocket(url);
  const pending = new Map();
  const listeners = new Map();
  let nextId = 1;

  ws.addEventListener("message", (event) => {
    const msg = JSON.parse(event.data);

    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
      return;
    }

    for (const fn of listeners.get(msg.method) ?? []) fn(msg.params);
  });

  return {
    ready: new Promise((resolve, reject) => {
      ws.addEventListener("open", resolve, { once: true });
      ws.addEventListener("error", () => reject(new Error("CDP socket failed")), {
        once: true,
      });
    }),

    send: (method, params = {}) =>
      new Promise((resolve, reject) => {
        const id = nextId++;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      }),

    /** Resolves true on the next `method` event, false if `timeout` wins. */
    once: (method, timeout) =>
      new Promise((resolve) => {
        const fns = listeners.get(method) ?? [];
        listeners.set(method, fns);

        const handler = () => finish(true);
        const timer = setTimeout(() => finish(false), timeout);

        function finish(fired) {
          clearTimeout(timer);
          listeners.set(
            method,
            (listeners.get(method) ?? []).filter((f) => f !== handler),
          );
          resolve(fired);
        }

        fns.push(handler);
      }),

    close: () => ws.close(),
  };
}

/* -------------------------------------------------------------------------- */

const chromePath = findChrome();
const filter = process.argv[2]?.toLowerCase();
const sites = (await loadSites()).filter(
  (s) => !filter || [s.id, s.name, s.domain].some((v) => v?.toLowerCase().includes(filter)),
);

if (sites.length === 0) {
  console.error(filter ? `No site matches "${filter}".` : "No sites in liveSites.");
  process.exit(1);
}

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-chrome-"));
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    `--user-data-dir=${profile}`,
    `--remote-debugging-port=${PORT}`,
    `--window-size=${WIDTH},${HEIGHT}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

let failed = 0;

try {
  const client = connect(await waitForDebugger());
  await client.ready;
  await client.send("Page.enable");

  // Pin the viewport, so a capture never depends on how Chrome happened to
  // size its window.
  await client.send("Emulation.setDeviceMetricsOverride", {
    width: WIDTH,
    height: HEIGHT,
    deviceScaleFactor: SCALE,
    mobile: false,
  });

  console.log(
    `\nCapturing ${sites.length} site(s) at ${WIDTH}×${HEIGHT}, JPEG q${QUALITY}\n`,
  );

  for (const site of sites) {
    const out = path.join(root, "public", site.shot);
    fs.mkdirSync(path.dirname(out), { recursive: true });

    try {
      const loaded = client.once("Page.loadEventFired", LOAD_TIMEOUT_MS);
      await client.send("Page.navigate", { url: site.href });
      const fired = await loaded;
      await sleep(SETTLE_MS);

      const { data } = await client.send("Page.captureScreenshot", {
        format: "jpeg",
        quality: QUALITY,
      });
      fs.writeFileSync(out, Buffer.from(data, "base64"));

      const kb = fs.statSync(out).size / 1024;
      // A tiny file means the page never painted — worth saying so rather than
      // shipping a white rectangle.
      const note = !fired
        ? "  — no load event; check the site"
        : kb < 8
          ? "  — suspiciously small"
          : "";
      console.log(
        `  ${note ? "? " : "ok"}  ${site.domain.padEnd(30)} ${kb.toFixed(0).padStart(4)} KB${note}`,
      );
    } catch (error) {
      failed++;
      console.log(`  FAIL  ${site.domain.padEnd(30)} ${error.message}`);
    }
  }

  client.close();
} finally {
  chrome.kill();
  // Chrome writes to its profile as it exits; give it a beat before removing.
  await sleep(400);
  fs.rmSync(profile, { recursive: true, force: true });
}

console.log(failed ? `\n${failed} capture(s) failed.\n` : `\nWrote to public/shots/.\n`);
process.exit(failed ? 1 : 0);
