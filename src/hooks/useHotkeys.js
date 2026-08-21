import { useEffect, useRef } from "react";

/** Keystrokes belong to the field, not the page, while one is focused. */
function isTyping(target) {
  const tag = target?.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target?.isContentEditable === true
  );
}

/** Normalise an event into a comparable string: "mod+k", "shift+?", "g". */
function describe(e) {
  const parts = [];
  // One binding covers ⌘K on a Mac and Ctrl+K everywhere else; writing them
  // separately is how a shortcut ends up working on only one platform.
  if (e.metaKey || e.ctrlKey) parts.push("mod");
  if (e.altKey) parts.push("alt");
  if (e.shiftKey) parts.push("shift");

  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key.toLowerCase();
  parts.push(key);
  return parts.join("+");
}

/**
 * Global keyboard shortcuts.
 *
 * The map is held in a ref and read at dispatch time, so handlers that close
 * over fresh state don't need to tear down and re-register the listener on
 * every render — a re-subscribing listener is how a shortcut ends up firing
 * against last render's state.
 *
 * Bindings marked `allowInInput` still fire while a field has focus; everything
 * else is suppressed, because a visitor typing "d" into the search box means
 * the letter d, not "toggle dark mode". `allowInDialog` is the same idea one
 * level up: a modal owns the keyboard until it is dismissed.
 */
export default function useHotkeys(bindings) {
  const map = useRef(bindings);
  map.current = bindings;

  useEffect(() => {
    const onKeyDown = (e) => {
      // Mid-composition (IME) keystrokes are not shortcuts.
      if (e.isComposing) return;

      const combo = describe(e);
      const binding = map.current[combo];
      if (!binding) return;

      const {
        run,
        allowInInput = false,
        allowInDialog = false,
        preventDefault = true,
      } = typeof binding === "function" ? { run: binding } : binding;

      if (isTyping(e.target) && !allowInInput) return;

      // A modal dialog owns the keyboard while it is up. Without this, reading a
      // case study and pressing "d" toggles the theme underneath it, and "g"
      // scrolls a page the visitor cannot even see.
      if (!allowInDialog && document.querySelector("dialog[open]")) return;
      if (preventDefault) e.preventDefault();
      run(e);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}
