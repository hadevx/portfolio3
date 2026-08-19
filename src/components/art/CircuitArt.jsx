/**
 * Circuit-trace artwork for the "computer engineering" card.
 *
 * Traces fan out from a central die to pads at the edges — a nod to the
 * hardware side without being a literal schematic.
 */
export default function CircuitArt({ className = "" }) {
  return (
    <svg
      viewBox="0 0 240 320"
      className={className}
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
        <rect x="99" y="139" width="42" height="42" rx="3" />

        {/* Pins */}
        <g strokeWidth="2.4">
          <path d="M98 126v-12M112 126v-12M126 126v-12M140 126v-12" />
          <path d="M98 194v12M112 194v12M126 194v12M140 194v12" />
          <path d="M86 138H74M86 152H74M86 166H74M86 180H74" />
          <path d="M154 138h12M154 152h12M154 166h12M154 180h12" />
        </g>

        {/* Traces heading out, with the right-angle bends of a real board */}
        <path d="M98 114V88H50V48" />
        <path d="M126 114V72h58V36" />
        <path d="M74 138H36v-46" />
        <path d="M166 166h44v54" />
        <path d="M112 206v44H62v40" />
        <path d="M140 206v30h52v52" />
        <path d="M74 180H44v72" />
        <path d="M166 138h30V88" />

        {/* Pads */}
        <g fill="var(--c-maroon-line)" stroke="none">
          <circle cx="50" cy="44" r="4.5" />
          <circle cx="184" cy="32" r="4.5" />
          <circle cx="36" cy="88" r="4.5" />
          <circle cx="210" cy="224" r="4.5" />
          <circle cx="62" cy="294" r="4.5" />
          <circle cx="192" cy="292" r="4.5" />
          <circle cx="44" cy="256" r="4.5" />
          <circle cx="196" cy="84" r="4.5" />
        </g>

        {/* Passives dotted along two traces */}
        <g strokeWidth="2.4">
          <rect x="44" y="60" width="12" height="7" rx="1.5" />
          <rect x="178" y="196" width="7" height="12" rx="1.5" />
          <rect x="56" y="266" width="12" height="7" rx="1.5" />
        </g>
      </g>
    </svg>
  );
}
