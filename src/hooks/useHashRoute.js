import { useCallback, useEffect, useState } from "react";

/**
 * The URL is the source of truth for which panel is open, and for which case
 * study is expanded.
 *
 * A tabbed page that keeps its state in React alone has three bugs a visitor
 * will hit within a minute: the back button leaves the site instead of closing
 * what they just opened, a reload dumps them back on the first tab, and there
 * is no way to send someone a link to the thing being discussed. Routing to the
 * hash fixes all three and costs no dependency — `#work` and
 * `#work/work-commerce` are just fragments.
 *
 * Format: `#<tab>` or `#<tab>/<cardId>`. Unknown fragments fall back to the
 * default tab rather than rendering an empty panel, so a stale link still lands
 * somewhere sensible.
 */

function parse(hash, isTab) {
  const raw = decodeURIComponent(hash.replace(/^#/, ""));
  if (!raw) return null;

  const [tab, card] = raw.split("/");
  if (!isTab(tab)) return null;

  return { tab, card: card || null };
}

export default function useHashRoute(isTab, fallback) {
  const read = useCallback(
    () => parse(window.location.hash, isTab) ?? { tab: fallback, card: null },
    [isTab, fallback],
  );

  const [route, setRoute] = useState(read);

  useEffect(() => {
    // Fires for back/forward and for in-page fragment links alike, which is why
    // this needs no cooperation from the components that navigate.
    const onHashChange = () => setRoute(read());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [read]);

  /**
   * Navigation is deliberately synchronous: `history.pushState` plus a state
   * update, rather than assigning to `location.hash` and waiting for the
   * `hashchange` event to come back around.
   *
   * That matters for one caller. The card → dialog morph opens inside a
   * `startViewTransition` callback, and the browser snapshots the page the
   * instant that callback returns — an event-loop round trip lands after the
   * snapshot, so the transition captures a page where nothing has changed yet.
   *
   * Back and forward still work: those fire `hashchange` themselves, which the
   * listener above picks up.
   *
   * `replace: true` is for state a visitor shouldn't have to press back through
   * twice — closing a dialog restores the tab's own URL without stacking an
   * extra entry on top of the one that opened it.
   */
  const navigate = useCallback((next, { replace = false } = {}) => {
    const target = next.card ? `#${next.tab}/${next.card}` : `#${next.tab}`;
    if (target === window.location.hash) return;

    if (replace) history.replaceState(null, "", target);
    else history.pushState(null, "", target);

    setRoute({ tab: next.tab, card: next.card || null });
  }, []);

  return [route, navigate];
}
