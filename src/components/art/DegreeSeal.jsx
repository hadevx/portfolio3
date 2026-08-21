/**
 * Degree seal.
 *
 * Text set on a circular path — the one thing SVG does natively and CSS
 * still cannot.
 *
 * Every stroke is currentColor; the ink itself is set on the card in cards.css
 * from --seal-ink, which is a deep green on a light page and a pale one on a
 * dark page. Baked in as a literal, the seal disappeared into the mint card the
 * moment that card turned dark.
 */
export default function DegreeSeal({ size = 118 }) {
  return (
    <svg
      viewBox="0 0 160 160"
      width={size}
      height={size}
      role="img"
      aria-label="B.Sc. Computer Engineering">
      <defs>
        <path id="seal-arc-top" d="M80 80m-58 0a58 58 0 1 1 116 0" fill="none" />
        <path id="seal-arc-bottom" d="M80 80m-50 0a50 50 0 1 0 100 0" fill="none" />
      </defs>

      <circle cx="80" cy="80" r="72" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="80" cy="80" r="62" fill="none" stroke="currentColor" strokeWidth="0.9" />

      <text
        fill="currentColor"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="12"
        fontWeight="600"
        letterSpacing="2.2">
        <textPath href="#seal-arc-top" startOffset="50%" textAnchor="middle">
          COMPUTER
        </textPath>
      </text>

      <text
        fill="currentColor"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="12"
        fontWeight="600"
        letterSpacing="2.2">
        <textPath href="#seal-arc-bottom" startOffset="50%" textAnchor="middle">
          ENGINEERING
        </textPath>
      </text>

      {/* Centre: a stylised chip, echoing the circuit card */}
      <g stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round">
        <rect x="66" y="66" width="28" height="28" rx="3" />
        <path d="M73 66v-7M80 66v-7M87 66v-7M73 94v7M80 94v7M87 94v7" />
        <path d="M66 73h-7M66 80h-7M66 87h-7M94 73h7M94 80h7M94 87h7" />
      </g>
      <text
        x="80"
        y="82"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="currentColor"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="10"
        fontWeight="800">
        B.Sc
      </text>
    </svg>
  );
}
