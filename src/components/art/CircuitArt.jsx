/**
 * Circuit-trace artwork for the "computer engineering" card.
 *
 * Traces fan out from a central die to pads at the edges — a nod to the
 * hardware side without being a literal schematic.
 *
 * The traces are declared once, as data, and drawn twice: a static copper layer
 * and a bright layer on top carrying a short dash that travels the length of
 * each path. That is the whole "current" effect — one `stroke-dashoffset`
 * animation over a dash pattern of "18 units on, 400 off", so all you ever see
 * of the bright layer is a single moving segment.
 *
 * Declaring the geometry once matters: a copy-pasted second set of paths is a
 * thing that silently drifts out of sync the first time a trace is nudged.
 */

/** Right-angle runs out to the board edge, the way a real layout is routed. */
const TRACES = [
  "M98 114V88H50V48",
  "M126 114V72h58V36",
  "M74 138H36v-46",
  "M166 166h44v54",
  "M112 206v44H62v40",
  "M140 206v30h52v52",
  "M74 180H44v72",
  "M166 138h30V88",
];

/** Each pad terminates the trace of the same index. */
const PADS = [
  [50, 44],
  [184, 32],
  [36, 88],
  [210, 224],
  [62, 294],
  [192, 292],
  [44, 256],
  [196, 84],
];

export default function CircuitArt({ className = "" }) {
  return (
    <svg
      viewBox="0 0 240 320"
      className={`circuit ${className}`}
      role="img"
      aria-label="Abstract circuit board traces radiating from a processor"
      preserveAspectRatio="xMidYMid meet">
      <g
        fill="none"
        stroke="var(--c-maroon-line)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round">
        {/* Central die */}
        <rect x="86" y="126" width="68" height="68" rx="6" />
        <rect className="circuit__core" x="99" y="139" width="42" height="42" rx="3" />

        {/* Pins */}
        <g strokeWidth="2.4">
          <path d="M98 126v-12M112 126v-12M126 126v-12M140 126v-12" />
          <path d="M98 194v12M112 194v12M126 194v12M140 194v12" />
          <path d="M86 138H74M86 152H74M86 166H74M86 180H74" />
          <path d="M154 138h12M154 152h12M154 166h12M154 180h12" />
        </g>

        {/* Copper */}
        {TRACES.map((d) => (
          <path key={d} d={d} />
        ))}

        {/* Pads */}
        <g fill="var(--c-maroon-line)" stroke="none">
          {PADS.map(([cx, cy], i) => (
            <circle
              className="circuit__pad"
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="4.5"
              style={{ "--i": i }}
            />
          ))}
        </g>

        {/* Passives dotted along two traces */}
        <g strokeWidth="2.4">
          <rect x="44" y="60" width="12" height="7" rx="1.5" />
          <rect x="178" y="196" width="7" height="12" rx="1.5" />
          <rect x="56" y="266" width="12" height="7" rx="1.5" />
        </g>
      </g>

      {/* Current. Decorative and on top, so it never affects the copper below. */}
      <g
        className="circuit__live"
        fill="none"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden>
        {TRACES.map((d, i) => (
          /* `pathLength="1"` renormalises every trace to a length of 1, so one
             dash pattern expressed in fractions travels the *whole* of each
             path — short or long — in the same time. Without it the dash is
             measured in user units, so it crosses a short trace and falls off
             the end of a long one. */
          <path key={d} pathLength="1" d={d} style={{ "--i": i }} />
        ))}
      </g>
    </svg>
  );
}
