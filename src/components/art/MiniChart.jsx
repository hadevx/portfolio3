/**
 * Small area chart standing in for the dashboard's revenue graph.
 *
 * Hand-built rather than pulling in a charting library for one decorative
 * card — the path is derived from the data so it stays honest.
 */
const DATA = [18, 26, 22, 38, 34, 52, 46, 64, 58, 78];

export default function MiniChart({ className = "" }) {
  const w = 300;
  const h = 150;
  const max = Math.max(...DATA);
  const step = w / (DATA.length - 1);

  const points = DATA.map((v, i) => [i * step, h - (v / max) * (h - 16) - 8]);
  const line = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${w} ${h} L0 ${h} Z`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      role="img"
      aria-label="Area chart trending upward"
      preserveAspectRatio="none">
      <defs>
        <linearGradient id="mc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5B6CFF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#5B6CFF" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Baseline grid */}
      <g stroke="var(--hairline)" strokeWidth="1">
        <path d={`M0 ${h * 0.25}H${w}M0 ${h * 0.5}H${w}M0 ${h * 0.75}H${w}`} />
      </g>

      <path className="mc__area" d={area} fill="url(#mc-fill)" />
      {/* The line is drawn on with a dash offset; the length is set in CSS to
          a value comfortably longer than the path so it always fully clears. */}
      <path
        className="mc__line"
        d={line}
        fill="none"
        stroke="#5B6CFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <circle
        className="mc__dot"
        cx={points.at(-1)[0]}
        cy={points.at(-1)[1]}
        r="4"
        /* The dot punches a hole in the line, so it is the card behind it. */
        fill="var(--surface)"
        stroke="#5B6CFF"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
