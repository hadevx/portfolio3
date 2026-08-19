import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Panel navigation.
 *
 * A real tablist: exactly one tab is selected at all times and each shows its
 * own panel. Follows the ARIA tabs pattern — roving tabindex so the group is a
 * single tab stop, arrow keys to move, Home/End to jump.
 *
 * The selected pill is a single element that slides between tabs rather than a
 * background toggling on and off, which is what makes the switch read as one
 * movement instead of two separate repaints.
 */
export default function FilterTabs({ tabs, active, onChange }) {
  const listRef = useRef(null);
  const [pill, setPill] = useState(null);

  const measure = useCallback(() => {
    const list = listRef.current;
    const current = list?.querySelector('[aria-selected="true"]');
    if (!list || !current) return;
    setPill({ left: current.offsetLeft, width: current.offsetWidth });
  }, []);

  // Layout effect so the pill is in place before paint — measuring in a normal
  // effect lets it flash at the previous tab's position for one frame.
  useLayoutEffect(measure, [measure, active, tabs]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    // Web fonts land after first paint and change tab widths under the pill.
    document.fonts?.ready.then(measure).catch(() => {});
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const focusTab = (index) => {
    const button = listRef.current?.querySelectorAll('[role="tab"]')?.[index];
    if (!button) return;
    button.focus();
    button.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  };

  const onKeyDown = (e) => {
    const i = tabs.findIndex((t) => t.id === active);
    let next = null;

    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;

    e.preventDefault();
    onChange(tabs[next].id);
    focusTab(next);
  };

  return (
    <div className="shell tabs">
      <div
        className="tabs__list"
        ref={listRef}
        role="tablist"
        aria-label="Sections"
        onKeyDown={onKeyDown}>
        {/* Decorative: the selected state is conveyed by aria-selected. */}
        {pill && (
          <span
            className="tabs__pill"
            aria-hidden
            style={{ "--pill-x": `${pill.left}px`, "--pill-w": `${pill.width}px` }}
          />
        )}

        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              className="tabs__tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange(tab.id)}>
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
