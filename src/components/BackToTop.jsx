import { ArrowUpRight } from "./art/Icons";

/**
 * Appears once the page has scrolled, returns to the top.
 *
 * Uses `scrollTo` with an explicit behaviour rather than an anchor so the
 * reduced-motion case can jump instantly instead of gliding.
 */
export default function BackToTop({ visible }) {
  const toTop = () => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className={`toTop${visible ? " toTop--in" : ""}`}
      onClick={toTop}
      // Hidden from the tab order while off-screen, so it can't be focused
      // into view while invisible.
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label="Back to top">
      <span className="toTop__glyph" aria-hidden>
        <ArrowUpRight size={14} />
      </span>
    </button>
  );
}
