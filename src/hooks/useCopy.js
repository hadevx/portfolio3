import { useCallback, useEffect, useRef, useState } from "react";

/** Async Clipboard API. Rejects when the document isn't focused, or when the
 *  permission is denied — both are ordinary, so failure is a return value. */
async function writeViaClipboardApi(text) {
  if (!navigator.clipboard?.writeText) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** Legacy path. Still the only one that works on insecure origins — which
 *  includes plain-HTTP LAN testing, exactly where you'd try this on a phone. */
function writeViaTextarea(text) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:-9999px;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Copy-to-clipboard with a short "copied" acknowledgement.
 *
 * Tries the modern API first and falls back when it *rejects*, not merely when
 * it's absent — an earlier version only checked for absence, so a rejected
 * write left the user with nothing copied and no feedback either.
 */
export default function useCopy(resetAfter = 1400) {
  const [copied, setCopied] = useState(null);
  const [failed, setFailed] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(
    async (text, key = text) => {
      const ok = (await writeViaClipboardApi(text)) || writeViaTextarea(text);

      clearTimeout(timer.current);
      // Surface the failure rather than swallowing it: a button that looks
      // like it worked but didn't is worse than one that admits it.
      setCopied(ok ? key : null);
      setFailed(ok ? null : key);
      timer.current = setTimeout(() => {
        setCopied(null);
        setFailed(null);
      }, resetAfter);

      return ok;
    },
    [resetAfter],
  );

  return { copied, failed, copy };
}
