import { useEffect, useLayoutEffect, useRef } from "react";

/** Nested/stacked dialogs share one lock, so closing the inner one doesn't
 *  hand scrolling back to the page while the outer one is still up. */
let locks = 0;

function lockScroll() {
  if (locks++ > 0) return;
  const root = document.documentElement;
  // Compensate for the scrollbar we're about to remove; without this the whole
  // page jumps a few pixels sideways as the dialog opens.
  const gap = window.innerWidth - root.clientWidth;
  root.style.overflow = "hidden";
  if (gap > 0) root.style.paddingRight = `${gap}px`;
}

function unlockScroll() {
  if (--locks > 0) return;
  locks = 0;
  const root = document.documentElement;
  root.style.overflow = "";
  root.style.paddingRight = "";
}

/**
 * Drives a native `<dialog>` from React state.
 *
 * `showModal()` is doing a surprising amount of work here, and it is all work
 * that hand-rolled overlays get wrong: it traps focus, makes the rest of the
 * document inert to both pointer and screen reader, puts the dialog in the top
 * layer so no z-index in the codebase can ever cover it, wires Escape, and
 * restores focus to the trigger on close. None of that is reimplemented below.
 *
 * What is left is the two things the element doesn't do: an exit animation
 * (`close()` is immediate, so the node is marked and closed a beat later) and
 * dismissing on a backdrop click (the backdrop is a pseudo-element, so a click
 * on it lands on the dialog itself — the rect test is how you tell the two
 * apart).
 */
export default function useDialog(open, onClose, { exitMs = 180 } = {}) {
  const ref = useRef(null);
  const closer = useRef(onClose);
  closer.current = onClose;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const onCancel = (e) => {
      // Escape would close the element without telling React, leaving `open`
      // true and the dialog shut — reopening it would then be a no-op.
      e.preventDefault();
      closer.current();
    };

    const onClick = (e) => {
      if (e.target !== node) return; // a click on the dialog's own content
      const r = node.getBoundingClientRect();
      const inside =
        e.clientX >= r.left &&
        e.clientX <= r.right &&
        e.clientY >= r.top &&
        e.clientY <= r.bottom;
      if (!inside) closer.current();
    };

    node.addEventListener("cancel", onCancel);
    node.addEventListener("click", onClick);
    return () => {
      node.removeEventListener("cancel", onCancel);
      node.removeEventListener("click", onClick);
    };
  }, []);

  // Layout effect, not a passive one: the card → dialog morph opens this from
  // inside a `startViewTransition` callback wrapped in `flushSync`, and the
  // browser snapshots the page the moment that callback returns. A passive
  // effect can land after the snapshot, which captures the dialog as still
  // closed and leaves the morph animating into nothing.
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (open) {
      if (!node.open) {
        node.showModal();
        lockScroll();
      }
      return;
    }

    if (!node.open) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      node.close();
      unlockScroll();
      return;
    }

    node.dataset.closing = "true";
    const timer = setTimeout(() => {
      delete node.dataset.closing;
      node.close();
      unlockScroll();
    }, exitMs);

    return () => clearTimeout(timer);
  }, [open, exitMs]);

  // Unmounting while open would leave the scroll locked forever.
  useEffect(
    () => () => {
      if (ref.current?.open) {
        ref.current.close();
        unlockScroll();
      }
    },
    [],
  );

  return ref;
}
