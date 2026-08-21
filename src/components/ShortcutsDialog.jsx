import useDialog from "../hooks/useDialog";
import { CloseIcon } from "./art/Icons";

/**
 * `mod` renders as ⌘ on Apple hardware and Ctrl everywhere else. Detected from
 * the platform string because there is no feature test for "which modifier does
 * this keyboard call the command key" — and printing Ctrl to a Mac user is the
 * kind of small wrongness that makes a shortcut list feel machine-generated.
 */
const isApple =
  typeof navigator !== "undefined" &&
  /mac|iphone|ipad|ipod/i.test(navigator.userAgentData?.platform || navigator.platform || "");

const MOD = isApple ? "⌘" : "Ctrl";

const GROUPS = [
  {
    name: "Navigation",
    items: [
      { keys: [MOD, "K"], label: "Open the command palette" },
      { keys: ["1", "–", "4"], label: "Jump straight to a section" },
      { keys: ["←", "→"], label: "Move between sections (while a tab is focused)" },
      { keys: ["G"], label: "Back to the top" },
    ],
  },
  {
    name: "Actions",
    items: [
      { keys: ["D"], label: "Cycle theme: system → light → dark" },
      { keys: ["C"], label: "Copy my email address" },
      { keys: [MOD, "P"], label: "Print or save as PDF (every section, expanded)" },
      { keys: ["?"], label: "Show this list" },
      { keys: ["Esc"], label: "Close whatever is open" },
    ],
  },
];

export default function ShortcutsDialog({ open, onClose }) {
  const ref = useDialog(open, onClose);

  return (
    <dialog className="sheet" ref={ref} aria-labelledby="shortcuts-title">
      <div className="sheet__panel">
        <header className="sheet__head">
          <h2 className="sheet__title" id="shortcuts-title">
            Keyboard shortcuts
          </h2>
          <button
            type="button"
            className="sheet__close"
            onClick={onClose}
            aria-label="Close shortcuts">
            <CloseIcon />
          </button>
        </header>

        <div className="sheet__body">
          {GROUPS.map((group) => (
            <section className="shortcuts" key={group.name}>
              <h3 className="shortcuts__name">{group.name}</h3>
              <dl className="shortcuts__list">
                {group.items.map((item) => (
                  <div className="shortcuts__row" key={item.label}>
                    <dt className="shortcuts__keys">
                      {item.keys.map((key, i) =>
                        key === "–" ? (
                          <span className="shortcuts__sep" key={i}>
                            to
                          </span>
                        ) : (
                          <kbd key={i}>{key}</kbd>
                        ),
                      )}
                    </dt>
                    <dd className="shortcuts__label">{item.label}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>

        <p className="sheet__foot">
          Letter shortcuts are ignored while a text field has focus, so typing in
          the palette never fires them.
        </p>
      </div>
    </dialog>
  );
}
