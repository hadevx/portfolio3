import { useEffect } from "react";

/**
 * A light that follows the pointer across the whole bento.
 *
 * One listener on the grid, not one per card. With thirty-odd cards on screen
 * the per-card version means thirty `pointermove` subscriptions competing on
 * every frame, and each one calls `getBoundingClientRect()` — a forced layout
 * flush — inside the handler. Delegating means exactly one handler runs, and
 * only the card under the cursor is measured.
 *
 * The rect is also cached for as long as the pointer stays on the same card,
 * so tracking across a card costs no layout at all: measure on entry, then just
 * arithmetic until the pointer crosses into the next one.
 *
 * The hook only writes `--mx` / `--my` and a class; how far the glow spreads
 * and how bright it is are CSS's business, which is what lets the dark theme
 * use a completely different intensity without touching this file.
 */
export default function useSpotlight(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    // Pointer position is meaningless on touch, and reduced motion asks for
    // less movement, not more. Skip the listener entirely in both cases.
    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let current = null; // the lit card
    let rect = null; // its cached bounds
    let frame = 0;
    let pending = null;

    const paint = () => {
      frame = 0;
      if (!current || !rect || !pending) return;
      current.style.setProperty("--mx", `${pending.x - rect.left}px`);
      current.style.setProperty("--my", `${pending.y - rect.top}px`);
    };

    const douse = () => {
      current?.classList.remove("is-lit");
      current = null;
      rect = null;
    };

    const onMove = (e) => {
      const card = e.target.closest?.(".card");

      if (card !== current) {
        douse();
        if (card) {
          current = card;
          rect = card.getBoundingClientRect();
          card.classList.add("is-lit");
        }
      }

      if (!current) return;
      pending = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(paint);
    };

    // A scroll invalidates the cached rect; cheaper to drop the light than to
    // re-measure on a frame the browser is already busy with.
    const onScroll = () => douse();

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", douse);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", douse);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      douse();
    };
  }, [ref]);
}
