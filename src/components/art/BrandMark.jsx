/**
 * Generic product mark used inside project mock-ups (the storefront phone,
 * the role card). Deliberately abstract so it reads as "a product" rather than
 * impersonating a real company's logo.
 */
export function Mark({ size = 34, bg = "#191932", fg = "#e9f58c" }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden focusable="false">
      <circle cx="20" cy="20" r="20" fill={bg} />
      <path d="M20 9v11" stroke={fg} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M20 19.5 25.5 27 20 31.5 14.5 27 20 19.5Z" fill={fg} />
    </svg>
  );
}

export function Wordmark({ label = "store", height = 26, color = "#191932" }) {
  return (
    <svg
      viewBox="0 0 132 34"
      height={height}
      role="img"
      aria-label={label}
      style={{ width: "auto" }}>
      <text
        x="0"
        y="26"
        fill={color}
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="30"
        fontWeight="800"
        letterSpacing="-1.4">
        {label}
      </text>
    </svg>
  );
}

export function Lockup({ label = "store", size = 38, color = "#191932" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Mark size={size} bg={color} fg="#e9f58c" />
      <Wordmark label={label} height={size * 0.74} color={color} />
    </div>
  );
}
