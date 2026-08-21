import { useEffect, useState } from "react";

/**
 * How far through the document the viewport has travelled, 0…1.
 *
 * Measured against scrollable *distance* (`scrollHeight - innerHeight`) rather
 * than document height, so the bar actually reaches 100% at the footer instead
 * of stopping a viewport short — the usual off-by-one-screen in these.
 *
 * Written to a CSS custom property on the element, not to React state: this
 * updates on every scroll frame, and re-rendering the tree sixty times a second
 * to move one bar is the difference between a smooth page and a janky one.
 * `hasScroll` is state because it changes rarely and gates rendering at all.
 */
export default function useScrollProgress(ref) {
  const [hasScroll, setHasScroll] = useState(false);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const scrollable = distance > 40;

      setHasScroll((was) => (was === scrollable ? was : scrollable));
      if (!scrollable) return;

      const progress = Math.min(Math.max(window.scrollY / distance, 0), 1);
      ref.current?.style.setProperty("--progress", progress.toFixed(4));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    // Panels swap height when a tab changes and when cards reveal; observing the
    // body catches both without the App having to tell us it changed.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref]);

  return hasScroll;
}
