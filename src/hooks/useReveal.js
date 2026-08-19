import { useEffect, useRef, useState } from "react";

/**
 * Scroll reveal.
 *
 * Deliberately not IntersectionObserver: IO only calls back when intersection
 * *changes*, so an element that goes from below the fold to above it in one
 * jump (anchor link, restored scroll position, a fast flick on a trackpad)
 * reports false → false and never fires. Those cards stay invisible forever.
 *
 * Instead every pending element shares one rAF-throttled scroll listener and
 * is measured directly, which cannot miss a state. The listener detaches once
 * the last element has been revealed, so the steady-state cost is zero.
 */

const pending = new Set();
let frame = 0;
let listening = false;

function measure() {
  frame = 0;
  const viewport = window.innerHeight;

  for (const item of pending) {
    const rect = item.node.getBoundingClientRect();
    const enteredView = rect.top < viewport * 0.92;
    const scrolledPast = rect.bottom < 0;

    if (enteredView || scrolledPast) {
      item.show();
      pending.delete(item);
    }
  }

  if (pending.size === 0) stop();
}

function schedule() {
  if (frame) return;
  frame = requestAnimationFrame(measure);
}

function start() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
}

function stop() {
  if (!listening) return;
  listening = false;
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
  cancelAnimationFrame(frame);
  frame = 0;
}

export default function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || shown) return;

    // Reduced motion: nothing to stagger, so show it and skip the bookkeeping.
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const item = { node, show: () => setShown(true) };
    pending.add(item);
    start();
    schedule(); // measure once on mount for anything already in view

    return () => {
      pending.delete(item);
      if (pending.size === 0) stop();
    };
  }, [shown]);

  return [ref, shown];
}
