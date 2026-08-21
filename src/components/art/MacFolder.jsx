/**
 * macOS-style folder.
 *
 * Four layers, back to front: the back panel with its tab, three sheets of
 * paper poking out of the top, and the front panel that holds them in.
 *
 * Built from positioned boxes rather than one SVG, because the folder has to
 * fill a bento tile whose aspect ratio changes at every breakpoint. A stretched
 * SVG turns circular corners into ellipses and the thing stops reading as an
 * icon; CSS `border-radius` stays circular at any size.
 *
 * The one part that genuinely needs a path is the tab. Its right edge sweeps
 * down into the back panel through two *opposing* curves — convex, then concave
 * — and no combination of `border-radius` produces an S-bend. That strip is a
 * fixed 20px tall and its viewBox is proportioned to how it actually renders,
 * so `preserveAspectRatio="none"` never distorts it enough to see.
 *
 * Everything is decorative: the card's pills carry the label, so the whole
 * assembly is hidden from the accessibility tree.
 */
export default function MacFolder() {
  return (
    <span className="macFolder" aria-hidden>
      <span className="macFolder__back">
        <svg
          className="macFolder__tab"
          viewBox="0 0 240 21"
          preserveAspectRatio="none"
          focusable="false">
          {/*
            Up the left edge, round the top-left corner, along the top of the
            tab, then a convex-then-concave sweep down to the bottom edge.

            The sweep has to land exactly on y=21 — the bottom of the box. An
            earlier version stopped a unit and a half short and ran a thin strip
            to the right edge, which put a sub-pixel row of fill *above* the
            back panel; antialiasing turned it into a visible hairline across
            the whole top-right of every folder. Landing on the edge means the
            right-hand section has no height at all, and the last 1px of the box
            overlaps the panel below it.
          */}
          <path d="M0 21V8a8 8 0 0 1 8-8h96a9 9 0 0 1 6.9 3.2l11 14.7a9 9 0 0 0 6.9 3.1H240Z" />
        </svg>
      </span>

      {/* Contents. Three, at descending widths and slight angles, so the stack
          reads as loose paper rather than one mis-drawn rectangle. */}
      <span className="macFolder__sheet macFolder__sheet--1" />
      <span className="macFolder__sheet macFolder__sheet--2" />
      <span className="macFolder__sheet macFolder__sheet--3" />

      <span className="macFolder__front" />
    </span>
  );
}
