import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Counts a figure up once, when `active` becomes true.
 *
 * Values in the content are display strings ("60+", "500", "152.500"), so the
 * numeric part is animated and any prefix/suffix is preserved. Decimal places
 * are preserved too — "152.500" is a three-decimal KD amount, and rounding it
 * to "153" would silently change the number being shown. A value with no
 * digits is returned untouched rather than mangled.
 */
export default function useCountUp(value, active, duration = 1100) {
  const parsed = useMemo(() => {
    const m = String(value).match(/^(\D*)(\d[\d,]*(?:\.\d+)?)(.*)$/s);
    if (!m) return null;

    const raw = m[2].replace(/,/g, "");
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const grouped = m[2].includes(",");

    return { prefix: m[1], suffix: m[3], target: Number(raw), decimals, grouped };
  }, [value]);

  const format = useMemo(() => {
    if (!parsed) return null;
    return (n) => {
      const body =
        parsed.decimals > 0
          ? n.toFixed(parsed.decimals)
          : parsed.grouped
            ? Math.round(n).toLocaleString()
            : String(Math.round(n));
      return `${parsed.prefix}${body}${parsed.suffix}`;
    };
  }, [parsed]);

  const [display, setDisplay] = useState(() => (parsed ? format(0) : value));
  const frame = useRef(0);

  useEffect(() => {
    if (!parsed || !active) return;

    // Reduced motion: land on the final figure rather than ticking to it.
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(format(parsed.target));
      return;
    }

    const start = performance.now();
    // Ease-out cubic: quick off the mark, settling gently — reads as precise
    // rather than mechanical.
    const ease = (t) => 1 - Math.pow(1 - t, 3);

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setDisplay(format(ease(t) * parsed.target));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [active, parsed, format, duration]);

  return display;
}
