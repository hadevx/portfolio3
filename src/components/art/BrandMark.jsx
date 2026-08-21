/**
 * Generic product mark used inside project mock-ups (the storefront phone,
 * the role card). Deliberately abstract so it reads as "a product" rather than
 * impersonating a real company's logo.
 */
export function Mark({ size = 34 }) {
  return (
    /* The two colours come from --mark-bg / --mark-fg rather than props,
       because they invert with the theme. They have to be applied as classes:
       `var()` is not valid inside an SVG presentation attribute, only in a CSS
       declaration — a `fill="var(--x)"` silently renders black. */
    <svg
      className="brandMark"
      viewBox="0 0 40 40"
      width={size}
      height={size}
      aria-hidden
      focusable="false">
      <circle className="brandMark__disc" cx="20" cy="20" r="20" />
      <path
        className="brandMark__stroke"
        d="M20 9v11"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path className="brandMark__glyph" d="M20 19.5 25.5 27 20 31.5 14.5 27 20 19.5Z" />
    </svg>
  );
}

export function Wordmark({ label = "store", height = 26, color = "currentColor" }) {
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

export function Lockup({ label = "store", size = 38 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Mark size={size} />
      {/* currentColor, so the wordmark takes the ink of whatever surface it is
          dropped onto — the phone mock in either theme, in practice. */}
      <Wordmark label={label} height={size * 0.74} />
    </div>
  );
}
