import { useCallback, useEffect, useState } from "react";

const KEY = "hn:theme";
const ORDER = ["system", "light", "dark"];

/** What the OS is currently asking for. */
function systemPrefersDark() {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

function resolve(pref) {
  return pref === "dark" || (pref === "system" && systemPrefersDark()) ? "dark" : "light";
}

/** Read what the boot script in index.html already decided, so the first React
 *  render agrees with the paint that already happened. */
function readPref() {
  const fromDom = document.documentElement.dataset.themePref;
  if (ORDER.includes(fromDom)) return fromDom;
  try {
    const stored = localStorage.getItem(KEY);
    return ORDER.includes(stored) ? stored : "system";
  } catch {
    return "system";
  }
}

/**
 * Theme preference: system / light / dark.
 *
 * Three states rather than a boolean. A plain toggle silently opts the visitor
 * out of their OS setting forever the first time they touch it; "system" is a
 * state you can return to, and it keeps tracking the OS afterwards.
 *
 * The switch itself is a circular wipe from the button, via the View
 * Transitions API. The API snapshots the old and new document and lets us
 * animate between them, so this is one clip-path animation over the whole page
 * rather than a per-property transition on forty tokens — which is why the
 * cards, the artwork and the SVGs all change together instead of racing.
 *
 * Everything degrades: without the API (or under reduced motion) the attribute
 * flips and the page repaints instantly, which is a perfectly good theme swap.
 */
export default function useTheme() {
  const [pref, setPref] = useState(readPref);
  const [resolved, setResolved] = useState(() => resolve(readPref()));

  // Follow the OS while — and only while — the preference is "system".
  useEffect(() => {
    if (pref !== "system") return;
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq) return;

    const onChange = () => setResolved(systemPrefersDark() ? "dark" : "light");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [pref]);

  // Single writer for the DOM + storage, so the boot script and React can never
  // disagree about what is on screen.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = resolved;
    root.dataset.themePref = pref;
    try {
      localStorage.setItem(KEY, pref);
    } catch {
      /* private mode; the preference just won't survive a reload */
    }
  }, [pref, resolved]);

  const apply = useCallback((next) => {
    setPref(next);
    setResolved(resolve(next));
  }, []);

  /**
   * @param next   the preference to move to
   * @param origin {x, y} in viewport coordinates — where the wipe starts.
   *               Usually the centre of the button that was clicked.
   */
  const setTheme = useCallback(
    (next, origin) => {
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      if (!document.startViewTransition || reduced || !origin) {
        apply(next);
        return;
      }

      const { x, y } = origin;
      // Radius that reaches the furthest corner from the origin — anything less
      // leaves an unrevealed wedge in the far corner at the end of the wipe.
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

      // Tells the stylesheet this transition is the theme wipe and not the
      // card morph, which wants the browser's default root cross-fade instead.
      document.documentElement.dataset.vt = "theme";

      const transition = document.startViewTransition(() => apply(next));

      // `.catch` before `.finally`: a skipped or interrupted transition rejects
      // `finished`, and a bare `.finally` would pass that rejection straight on
      // as an unhandled one.
      transition.finished
        .catch(() => {})
        .finally(() => {
          delete document.documentElement.dataset.vt;
        });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${radius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 520,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              // Clip the incoming snapshot, not the document: the outgoing one
              // stays put underneath and the circle reads as a reveal.
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {
          /* a transition already running, or the page navigated — the state
             change itself still landed, which is the part that matters */
        });
    },
    [apply],
  );

  /** system → light → dark → system. */
  const cycleTheme = useCallback(
    (origin) => setTheme(ORDER[(ORDER.indexOf(pref) + 1) % ORDER.length], origin),
    [pref, setTheme],
  );

  return { pref, resolved, setTheme, cycleTheme };
}
