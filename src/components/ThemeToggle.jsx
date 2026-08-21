import { MonitorIcon, MoonIcon, SunIcon } from "./art/Icons";

const OPTIONS = [
  { id: "system", label: "System", Icon: MonitorIcon },
  { id: "light", label: "Light", Icon: SunIcon },
  { id: "dark", label: "Dark", Icon: MoonIcon },
];

/**
 * Three-state theme control.
 *
 * A radiogroup rather than a toggle button, because "follow the system" is a
 * real state and not the absence of a choice — with a two-way switch there is
 * no way back to it once you have touched the control.
 *
 * The click coordinates are passed up to `onChange`: the theme swap animates as
 * a circle expanding from wherever it was triggered, so the control needs to
 * say where it was pressed. `getBoundingClientRect` on the button, not the
 * event's own clientX/Y — a keyboard activation reports (0, 0), which would
 * wipe from the top-left corner instead of from the control the visitor just
 * used.
 */
export default function ThemeToggle({ value, onChange }) {
  const index = Math.max(
    OPTIONS.findIndex((o) => o.id === value),
    0,
  );

  const pick = (e, id) => {
    const r = e.currentTarget.getBoundingClientRect();
    onChange(id, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };

  return (
    <div
      className="themeSwitch"
      role="radiogroup"
      aria-label="Colour theme"
      style={{ "--thumb": index }}>
      {/* Decorative; the selected state is carried by aria-checked below. */}
      <span className="themeSwitch__thumb" aria-hidden />

      {OPTIONS.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={value === id}
          // Roving tabindex: the group is one tab stop, like the section tabs.
          tabIndex={value === id ? 0 : -1}
          className="themeSwitch__opt"
          title={`${label} theme`}
          onClick={(e) => pick(e, id)}>
          <Icon size={13} />
          <span className="sr-only">{label} theme</span>
        </button>
      ))}
    </div>
  );
}
