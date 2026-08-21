import { useEffect } from "react";

/** Glyphs the noise is drawn from — dense, monospace-ish, no letters that
 *  could be misread as the real text landing early. */
const NOISE = "▚▞▛▜░▒▓/|<>=+*·:;#$%&";

const FRAME_MS = 1000 / 30; // the effect reads better slightly under 60fps
const HOLD_MS = 2600;

/**
 * Cycles a line of text, decoding each phrase into place character by character.
 *
 * Two decisions worth naming:
 *
 * 1. It writes `textContent` through a ref instead of returning a string for
 *    React to render. This updates thirty times a second; routing that through
 *    state would re-render the component — and every child — on each frame to
 *    change one text node. The DOM write is the whole job, so do only that.
 *
 * 2. Each character gets its own randomised start and end frame, so the line
 *    resolves in a ragged wave rather than a clean left-to-right sweep. The
 *    uniform version looks like a loading bar; the ragged one looks like it is
 *    being decoded.
 *
 * Under reduced motion the phrase is simply written out and the cycle stops —
 * a permanently animating text node is exactly what that setting is asking to
 * be spared.
 */
export default function useScramble(ref, phrases) {
  useEffect(() => {
    const node = ref.current;
    if (!node || !phrases?.length) return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = phrases[0];
      return;
    }

    let index = 0;
    let raf = 0;
    let timer = 0;
    let cancelled = false;

    /** Resolve `to`, one frame at a time, then hold and move on. */
    const decode = (from, to) => {
      const length = Math.max(from.length, to.length);
      // Pre-computed schedule: character i starts scrambling at `start` and
      // settles at `end`. Both are randomised, which is what makes it ragged.
      const plan = Array.from({ length }, (_, i) => {
        const start = Math.floor(i * 0.6 + Math.random() * 12);
        return { start, end: start + 6 + Math.floor(Math.random() * 14) };
      });

      let frame = 0;
      let last = 0;

      const tick = (now) => {
        if (cancelled) return;

        // Throttle to FRAME_MS rather than trusting rAF's cadence: on a 120Hz
        // display an untimed version resolves in half the intended time.
        if (now - last < FRAME_MS) {
          raf = requestAnimationFrame(tick);
          return;
        }
        last = now;

        let out = "";
        let settled = 0;

        for (let i = 0; i < length; i++) {
          const { start, end } = plan[i];
          if (frame >= end) {
            out += to[i] ?? "";
            settled++;
          } else if (frame >= start) {
            const target = to[i] ?? " ";
            // Spaces stay spaces; scrambling them makes the line jitter in
            // width and drags the layout around with it.
            out += target === " " ? " " : NOISE[(Math.random() * NOISE.length) | 0];
          } else {
            out += from[i] ?? "";
          }
        }

        node.textContent = out;
        frame++;

        if (settled === length) {
          timer = setTimeout(() => {
            index = (index + 1) % phrases.length;
            decode(to, phrases[index]);
          }, HOLD_MS);
          return;
        }

        raf = requestAnimationFrame(tick);
      };

      raf = requestAnimationFrame(tick);
    };

    // Start from blanks so the first phrase decodes in on load too.
    node.textContent = phrases[0];
    timer = setTimeout(() => {
      index = 1 % phrases.length;
      decode(phrases[0], phrases[index]);
    }, HOLD_MS);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [ref, phrases]);
}
