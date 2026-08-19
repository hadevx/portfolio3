/**
 * "hn" personal mark.
 *
 * Drawn as vector paths so it stays crisp at any size and recolours with
 * `currentColor`. Round caps give it the soft marker quality of a signature.
 */
export default function Monogram({ height = 22, title = "Hussain" }) {
  return (
    <svg
      viewBox="2 -2 96 60"
      height={height}
      role="img"
      aria-label={title}
      style={{ width: "auto" }}>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="7.4"
        strokeLinecap="round"
        strokeLinejoin="round">
        {/* h — ascender, then the shoulder */}
        <path d="M12 4c3.2 12 3.4 26 1.4 42" />
        <path d="M13.6 30c4-6 9-8.4 13-5.6 3 2.1 3.8 7.2 2.4 15.6" />

        {/* n — stem and shoulder */}
        <path d="M45 24.4c1.4 5.6 1.6 11.2.6 16.8" />
        <path d="M45.8 29c4.2-5.6 9.4-7.4 13-4.4 2.8 2.4 3.4 7.6 2 16.6" />

        {/* Underscore flourish */}
        <path d="M10 50c18 5 42 4 62-2" strokeWidth="5" />
      </g>
    </svg>
  );
}
