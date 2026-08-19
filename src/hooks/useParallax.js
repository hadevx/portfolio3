import { useCallback, useEffect, useRef } from "react";

/**
 * Pointer-follow parallax for a card's artwork.
 *
 * Writes `--px` / `--py` (roughly -1…1) onto the element; CSS decides how far
 * to move. Writing custom properties instead of setting `transform` directly
 * keeps the movement declarative and lets a media query switch it off.
 *
 * Only runs for fine pointers — on a touch screen there is no hover position,
 * and attaching move handlers there costs work for no visual payoff.
 */
export default function useParallax() {
  const ref = useRef(null);
  const frame = useRef(0);
  const target = useRef({ x: 0, y: 0 });

  const apply = useCallback(() => {
    frame.current = 0;
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--px", target.current.x.toFixed(3));
    node.style.setProperty("--py", target.current.y.toFixed(3));
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const fine = window.matchMedia?.("(pointer: fine)").matches;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const onMove = (e) => {
      const r = node.getBoundingClientRect();
      // Normalise to -1…1 around the card's centre.
      target.current = {
        x: ((e.clientX - r.left) / r.width - 0.5) * 2,
        y: ((e.clientY - r.top) / r.height - 0.5) * 2,
      };
      // Throttle to one write per frame; pointermove fires far more often.
      if (!frame.current) frame.current = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      target.current = { x: 0, y: 0 };
      if (!frame.current) frame.current = requestAnimationFrame(apply);
    };

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame.current);
    };
  }, [apply]);

  return ref;
}
