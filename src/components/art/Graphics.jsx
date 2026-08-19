/** Small standalone graphics used inside individual bento cards. */

/** Soft Midjourney-style gradient wash. `hue` shifts it between cards. */
export function GradientWash({ variant = "lime" }) {
  const stops =
    variant === "lime"
      ? ["#f2ffa8", "#dff06b", "#b9d94e"]
      : ["#fff6b0", "#f7e07a", "#e8c74a"];

  return (
    <svg
      viewBox="0 0 200 130"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      focusable="false"
      style={{ width: "100%", height: "100%", display: "block" }}>
      <defs>
        <radialGradient id={`gw-a-${variant}`} cx="0.28" cy="0.3" r="0.8">
          <stop offset="0%" stopColor={stops[0]} />
          <stop offset="100%" stopColor={stops[1]} />
        </radialGradient>
        <radialGradient id={`gw-b-${variant}`} cx="0.8" cy="0.78" r="0.6">
          <stop offset="0%" stopColor={stops[2]} stopOpacity="0.95" />
          <stop offset="100%" stopColor={stops[2]} stopOpacity="0" />
        </radialGradient>
        <filter id={`gw-blur-${variant}`}>
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <rect width="200" height="130" fill={`url(#gw-a-${variant})`} />
      <g filter={`url(#gw-blur-${variant})`}>
        <ellipse cx="60" cy="40" rx="58" ry="40" fill="#ffffff" opacity="0.5" />
        <ellipse cx="150" cy="96" rx="62" ry="44" fill={stops[2]} opacity="0.85" />
        <ellipse cx="120" cy="20" rx="40" ry="26" fill="#fbffd6" opacity="0.7" />
      </g>
      <rect width="200" height="130" fill={`url(#gw-b-${variant})`} />
    </svg>
  );
}

/** The little mascot on the sticker sheet. */
export function BlobCharacter({ size = 56 }) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} aria-hidden focusable="false">
      <path
        d="M30 6c11 0 19 8 19 19 0 7-3 12-3 18s-4 11-16 11-16-5-16-11 -3-11-3-18C11 14 19 6 30 6Z"
        fill="#8fd14f"
      />
      <circle cx="23" cy="26" r="3.4" fill="#16321a" />
      <circle cx="37" cy="26" r="3.4" fill="#16321a" />
      <path
        d="M24 36c3.6 3 8.4 3 12 0"
        fill="none"
        stroke="#16321a"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M30 6c-2-3-1-5 2-6" fill="none" stroke="#8fd14f" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Iridescent circular sticker used for "AI b*tch" and "low-code". */
export function GradientSticker({ label, from, to, size = 88, rotate = 0 }) {
  const id = label.replace(/\W/g, "");
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      style={{ transform: `rotate(${rotate}deg)` }}>
      <defs>
        <linearGradient id={`st-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="47" fill={`url(#st-${id})`} stroke="#fff" strokeWidth="4" />
      <text
        x="50"
        y="50"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#16161a"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="17"
        fontWeight="800"
        letterSpacing="-0.5">
        {label}
      </text>
    </svg>
  );
}
