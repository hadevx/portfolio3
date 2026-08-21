import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import useDialog from "../hooks/useDialog";
import { rank, segment } from "../lib/fuzzy";
import { buildIndex } from "../lib/searchIndex";
import { ArrowUpRight, CornerReturn, SearchIcon } from "./art/Icons";

const RECENTS_KEY = "hn:recents";
const MAX_RECENTS = 4;

function readRecents() {
  try {
    const parsed = JSON.parse(localStorage.getItem(RECENTS_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.slice(0, MAX_RECENTS) : [];
  } catch {
    return [];
  }
}

function pushRecent(id) {
  try {
    const next = [id, ...readRecents().filter((r) => r !== id)].slice(0, MAX_RECENTS);
    localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
  } catch {
    /* private mode — recents just don't persist */
  }
}

/** Bold the characters the query actually matched, without dangerouslySetInnerHTML. */
function Highlight({ text, ranges }) {
  if (!text) return null;
  return segment(text, ranges).map((part, i) =>
    part.hit ? (
      <mark className="cmdk__hit" key={i}>
        {part.text}
      </mark>
    ) : (
      <span key={i}>{part.text}</span>
    ),
  );
}

/**
 * Command palette, opened with Ctrl/⌘ + K.
 *
 * Searches every card in every panel plus a set of page actions, ranked by the
 * fuzzy matcher in lib/fuzzy.js. Built on a native `dialog` element (see
 * useDialog), so focus containment, Escape and focus restoration are the
 * platform's job rather than another hand-rolled trap.
 *
 * The ARIA shape is the combobox-with-listbox pattern: focus never leaves the
 * text field, and the arrow keys move `aria-activedescendant` instead. That is
 * the part hand-built palettes get wrong by moving DOM focus into the list —
 * which works for a mouse, and strands a screen reader outside the field it is
 * meant to be typing into.
 */
export default function CommandPalette({ open, onClose, onNavigate, actions = [] }) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const dialogRef = useDialog(open, onClose);

  // The content half is derived from static data, so it is built once for the
  // life of the page — `actions` close over live state and are rebuilt when
  // that state changes, which is why the two halves are memoised separately.
  const content = useMemo(() => buildIndex(), []);
  const index = useMemo(() => [...actions, ...content], [actions, content]);

  const [recents, setRecents] = useState(readRecents);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setCursor(0);
    setRecents(readRecents());
    // The dialog only enters the top layer once useDialog has called
    // showModal() in its own effect — focus on the next frame, so we aren't
    // focusing an element the browser still treats as inert.
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  /**
   * With no query, show recently opened items and the actions — a palette that
   * opens empty makes a visitor guess what it can even do.
   */
  const results = useMemo(() => {
    if (!query.trim()) {
      const recent = recents
        .map((id) => index.find((e) => e.id === id))
        .filter(Boolean)
        .map((entry) => ({ entry: { ...entry, group: "Recent" }, marks: {} }));

      const seen = new Set(recent.map((r) => r.entry.id));
      const rest = index
        .filter((e) => !seen.has(e.id) && (e.type === "action" || e.type === "section"))
        .map((entry) => ({ entry, marks: {} }));

      return [...recent, ...rest];
    }

    return rank(query, index, { limit: 14 });
  }, [query, index, recents]);

  // A shrinking result list can leave the cursor past the end.
  useEffect(() => {
    setCursor((c) => Math.min(c, Math.max(results.length - 1, 0)));
  }, [results.length]);

  const select = useCallback(
    (result) => {
      if (!result) return;
      const { entry } = result;
      if (entry.type !== "action") pushRecent(entry.id);
      onClose();

      // Run after the close, so the dialog's focus restoration doesn't fight
      // the scroll or focus move that follows.
      //
      // Commands carry their own `run`; content entries deliberately don't —
      // the index is built from `content.js`, which knows nothing about
      // routing. Navigating them is the caller's job.
      requestAnimationFrame(() => {
        if (entry.type === "action") entry.run();
        else onNavigate?.({ tab: entry.tab, card: entry.cardId ?? null });
      });
    },
    [onClose, onNavigate],
  );

  const move = useCallback(
    (delta) => {
      setCursor((c) => {
        if (results.length === 0) return 0;
        // Wrap: pressing up on the first row is a fast way to reach the last.
        const next = (c + delta + results.length) % results.length;
        listRef.current
          ?.querySelector(`#cmdk-opt-${next}`)
          ?.scrollIntoView({ block: "nearest" });
        return next;
      });
    },
    [results.length],
  );

  const onKeyDown = (e) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        move(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        move(-1);
        break;
      case "Home":
        e.preventDefault();
        setCursor(0);
        break;
      case "End":
        e.preventDefault();
        setCursor(Math.max(results.length - 1, 0));
        break;
      case "Enter":
        e.preventDefault();
        select(results[cursor]);
        break;
      default:
        break;
    }
  };

  // Group headings are rendered inline, so track which row starts a new group.
  let lastGroup = null;

  return (
    <dialog className="cmdk" ref={dialogRef} aria-label="Search and commands">
      <div className="cmdk__panel">
        <div className="cmdk__field">
          <span className="cmdk__fieldIcon" aria-hidden>
            <SearchIcon />
          </span>

          <input
            ref={inputRef}
            className="cmdk__input"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-autocomplete="list"
            aria-activedescendant={results.length ? `cmdk-opt-${cursor}` : undefined}
            placeholder="Search work, skills, sections…"
            value={query}
            spellCheck="false"
            autoComplete="off"
            onChange={(e) => {
              setQuery(e.target.value);
              setCursor(0);
            }}
            onKeyDown={onKeyDown}
          />

          <kbd className="cmdk__esc">Esc</kbd>
        </div>

        <ul className="cmdk__list" id="cmdk-list" ref={listRef} role="listbox">
          {results.map((result, i) => {
            const { entry, marks } = result;
            const header = entry.group !== lastGroup ? entry.group : null;
            lastGroup = entry.group;

            return (
              <li key={entry.id} className="cmdk__row">
                {header && (
                  /* Presentational: the option labels below already carry
                     everything needed to tell the rows apart. */
                  <p className="cmdk__group" role="presentation">
                    {header}
                  </p>
                )}

                <div
                  id={`cmdk-opt-${i}`}
                  role="option"
                  aria-selected={i === cursor}
                  className={`cmdk__item${i === cursor ? " is-active" : ""}`}
                  onClick={() => select(result)}
                  // Hover moves the cursor so mouse and keyboard never disagree
                  // about which row Enter would open.
                  onPointerMove={() => setCursor(i)}>
                  <span className="cmdk__icon" aria-hidden>
                    {entry.icon ?? <span className="cmdk__dot" />}
                  </span>

                  <span className="cmdk__copy">
                    <span className="cmdk__title">
                      <Highlight text={entry.title} ranges={marks.title} />
                    </span>
                    {(entry.subtitle || entry.body) && (
                      <span className="cmdk__sub">
                        <Highlight
                          text={entry.subtitle || entry.body}
                          ranges={marks.subtitle || marks.body}
                        />
                      </span>
                    )}
                  </span>

                  {entry.hint ? (
                    <kbd className="cmdk__hint">{entry.hint}</kbd>
                  ) : (
                    <span className="cmdk__go" aria-hidden>
                      <ArrowUpRight size={12} />
                    </span>
                  )}
                </div>
              </li>
            );
          })}

          {results.length === 0 && (
            <li className="cmdk__empty">
              <p className="cmdk__emptyTitle">No matches for “{query}”</p>
              <p className="cmdk__emptyText">
                Try a technology, a project name, or a section.
              </p>
            </li>
          )}
        </ul>

        <footer className="cmdk__foot">
          <span className="cmdk__legend">
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span className="cmdk__legend">
            <kbd className="cmdk__kbdWide">
              <CornerReturn />
            </kbd>
            open
          </span>
          <span className="cmdk__legend cmdk__legend--end">
            {results.length} {results.length === 1 ? "result" : "results"}
          </span>
        </footer>
      </div>
    </dialog>
  );
}
