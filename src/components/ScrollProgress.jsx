import { useRef } from "react";

import useScrollProgress from "../hooks/useScrollProgress";

/**
 * Reading-progress bar along the bottom edge of the header.
 *
 * The fill is a `scaleX` on a pre-painted element driven by a CSS variable, not
 * an animated `width`. Width is a layout property — changing it every scroll
 * frame makes the browser re-lay-out and repaint the bar; a transform is
 * composited and never touches layout at all. Same picture, none of the cost.
 *
 * Purely decorative — the scrollbar already tells assistive tech this, so the
 * element is hidden from the accessibility tree rather than announced twice.
 */
export default function ScrollProgress() {
  const ref = useRef(null);
  const hasScroll = useScrollProgress(ref);

  return (
    <div
      className={`progress${hasScroll ? " progress--on" : ""}`}
      ref={ref}
      aria-hidden="true">
      <span className="progress__fill" />
    </div>
  );
}
