/**
 * Profile portrait.
 *
 * A flat vector stand-in — swap it for a photograph by replacing this
 * component's contents; the circular crop is handled by the parent.
 */
export default function Avatar({ size = 76 }) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role="img"
      aria-label="Portrait of Hussain">
      <defs>
        <linearGradient id="av-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfd8ea" />
          <stop offset="100%" stopColor="#aab6cd" />
        </linearGradient>
        <clipPath id="av-clip">
          <circle cx="60" cy="60" r="60" />
        </clipPath>
      </defs>

      <g clipPath="url(#av-clip)">
        <rect width="120" height="120" fill="url(#av-bg)" />

        {/* Shoulders */}
        <path d="M20 120c3-20 16-30 40-30s37 10 40 30H20Z" fill="#20242e" />
        {/* Collar */}
        <path d="M50 92l10 12 10-12 6 3-16 19-16-19 6-3Z" fill="#2e3440" />

        {/* Neck */}
        <path d="M51 76h18v16c0 5-18 5-18 0V76Z" fill="#b9825f" />

        {/* Head */}
        <ellipse cx="60" cy="58" rx="21" ry="25" fill="#cf9670" />

        {/* Short hair with a clean side part */}
        <path
          d="M38 56c-1-17 9-27 22-27s23 10 22 27c-2-6-4-10-7-12-6 4-20 6-30 2-3 2-5 5-7 10Z"
          fill="#1d1712"
        />
        {/* Trimmed beard line */}
        <path
          d="M40 62c1 12 9 21 20 21s19-9 20-21c1 14-6 27-20 27s-21-13-20-27Z"
          fill="#1d1712"
          opacity="0.9"
        />

        {/* Features */}
        <g fill="#2b1f18">
          <ellipse cx="51" cy="57" rx="2.4" ry="2.9" />
          <ellipse cx="69" cy="57" rx="2.4" ry="2.9" />
        </g>
        <path
          d="M44 48c3-2.4 7-2.6 10-1M66 47c3-1.6 7-1.4 10 1"
          fill="none"
          stroke="#2b1f18"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M55 71c3 2 7 2 10 0"
          fill="none"
          stroke="#8a5638"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
