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

export function SearchIcon({ size = 14 }) {
  return (
    <svg {...base} width={size} height={size}>
      <circle cx="7.2" cy="7.2" r="4.4" />
      <path d="m10.5 10.5 3 3" />
    </svg>
  );
}

/** The ⏎ glyph on the palette's footer legend. */
export function CornerReturn({ size = 12 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M13 3.5v4a2 2 0 0 1-2 2H3.5" />
      <path d="m6 7-2.5 2.5L6 12" />
    </svg>
  );
}

export function SunIcon({ size = 14 }) {
  return (
    <svg {...base} width={size} height={size}>
      <circle cx="8" cy="8" r="3.1" />
      <path d="M8 1.6v1.5M8 12.9v1.5M14.4 8h-1.5M3.1 8H1.6M12.5 3.5l-1 1M4.5 11.5l-1 1M12.5 12.5l-1-1M4.5 4.5l-1-1" />
    </svg>
  );
}

export function MoonIcon({ size = 14 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M13.4 9.6A5.8 5.8 0 0 1 6.4 2.6a5.9 5.9 0 1 0 7 7Z" />
    </svg>
  );
}

/** "Follow the system" — a display, rather than a third sun/moon variant. */
export function MonitorIcon({ size = 14 }) {
  return (
    <svg {...base} width={size} height={size}>
      <rect x="1.8" y="2.8" width="12.4" height="8.4" rx="1.6" />
      <path d="M6 14h4M8 11.2V14" />
    </svg>
  );
}

/** Corner brackets: "open this card in full". */
export function ExpandIcon({ size = 12 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M6.2 2.6H2.6v3.6M9.8 2.6h3.6v3.6M13.4 9.8v3.6H9.8M6.2 13.4H2.6V9.8" />
    </svg>
  );
}

export function CloseIcon({ size = 14 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="m4 4 8 8M12 4l-8 8" />
    </svg>
  );
}

export function KeyboardIcon({ size = 14 }) {
  return (
    <svg {...base} width={size} height={size}>
      <rect x="1.6" y="4" width="12.8" height="8" rx="1.6" />
      <path d="M4.4 6.8h.01M7 6.8h.01M9.6 6.8h.01M12 6.8h.01M4.4 9.4h7.2" />
    </svg>
  );
}

export function PrinterIcon({ size = 14 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M4.4 6V2.6h7.2V6" />
      <rect x="2.2" y="6" width="11.6" height="5" rx="1.4" />
      <path d="M4.4 9.4h7.2v4H4.4z" />
    </svg>
  );
}

export function GithubIcon({ size = 14 }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden
      focusable="false">
      <path d="M8 .5a7.5 7.5 0 0 0-2.37 14.62c.37.07.5-.16.5-.36v-1.3c-2.09.45-2.53-1-2.53-1-.34-.87-.83-1.1-.83-1.1-.68-.47.05-.46.05-.46.75.05 1.15.78 1.15.78.67 1.15 1.76.82 2.19.63.07-.49.26-.82.48-1.01-1.67-.19-3.42-.84-3.42-3.72 0-.82.29-1.5.77-2.02-.08-.19-.34-.96.07-2 0 0 .63-.2 2.06.77a7.1 7.1 0 0 1 3.75 0c1.43-.97 2.06-.77 2.06-.77.41 1.04.15 1.81.08 2 .48.52.77 1.2.77 2.02 0 2.89-1.76 3.53-3.43 3.71.27.24.51.69.51 1.4v2.07c0 .2.13.44.5.36A7.5 7.5 0 0 0 8 .5Z" />
    </svg>
  );
}

/** The ⌘-in-a-box used on the header's palette trigger. */
export function CommandIcon({ size = 12 }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth={1.3}>
      <path d="M6 6h4v4H6z" />
      <path d="M6 6V4.5a1.5 1.5 0 1 0-1.5 1.5H6Zm4 0V4.5A1.5 1.5 0 1 1 11.5 6H10Zm0 4v1.5a1.5 1.5 0 1 0 1.5-1.5H10Zm-4 0v1.5A1.5 1.5 0 1 1 4.5 10H6Z" />
    </svg>
  );
}

/** Play-in-a-frame: "run this here". */
export function PlayIcon({ size = 12 }) {
  return (
    <svg {...base} width={size} height={size}>
      <rect x="1.8" y="2.8" width="12.4" height="10.4" rx="2" />
      <path d="M6.6 6.2 10 8l-3.4 1.8Z" fill="currentColor" />
    </svg>
  );
}

export function LayersIcon({ size = 14 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="m8 1.8 6 3.1-6 3.1-6-3.1 6-3.1Z" />
      <path d="m2 8.6 6 3.1 6-3.1M2 11.6l6 3.1 6-3.1" />
    </svg>
  );
}
