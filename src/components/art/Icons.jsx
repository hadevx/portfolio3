/**
 * Icon set, drawn inline so they inherit `currentColor` and need no runtime.
 * All icons share a 16-unit box and 1.5 stroke for optical consistency.
 */

const base = {
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
};

export function PinIcon({ size = 12 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M13 6.7c0 3.5-5 8-5 8s-5-4.5-5-8a5 5 0 0 1 10 0Z" />
      <circle cx="8" cy="6.6" r="1.8" />
    </svg>
  );
}

export function PencilIcon({ size = 13 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M11.2 2.4a1.7 1.7 0 0 1 2.4 2.4L5.5 12.9l-3.2.8.8-3.2 8.1-8.1Z" />
    </svg>
  );
}

export function CopyIcon({ size = 13 }) {
  return (
    <svg {...base} width={size} height={size}>
      <rect x="5.4" y="5.4" width="8.2" height="8.2" rx="2" />
      <path d="M10.6 5.4V4a1.6 1.6 0 0 0-1.6-1.6H4A1.6 1.6 0 0 0 2.4 4v5a1.6 1.6 0 0 0 1.6 1.6h1.4" />
    </svg>
  );
}

export function CheckIcon({ size = 13 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="m3 8.4 3.2 3.2L13 4.8" />
    </svg>
  );
}

/** The ↗ used on every outbound link in the reference. */
export function ArrowUpRight({ size = 10 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth={1.8}>
      <path d="M4.8 11.2 11.2 4.8M5.6 4.8h5.6v5.6" />
    </svg>
  );
}

export function BoltIcon({ size = 12 }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden
      focusable="false">
      <path d="M9.3 1 3 9.1h3.9L6.2 15 13 6.6H9L9.3 1Z" />
    </svg>
  );
}

export function ChevronDown({ size = 12 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="m4 6.2 4 4 4-4" />
    </svg>
  );
}

export function GridIcon({ size = 12 }) {
  return (
    <svg {...base} width={size} height={size}>
      <rect x="2.4" y="2.4" width="11.2" height="11.2" rx="1.6" />
      <path d="M2.4 6.6h11.2M6.4 6.6v7" />
    </svg>
  );
}

export function FilterIcon({ size = 12 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M2.6 4h10.8M4.6 8h6.8M6.6 12h2.8" />
    </svg>
  );
}
