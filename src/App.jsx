import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";

import Header from "./components/Header";
import ProfileHero from "./components/ProfileHero";
import FilterTabs from "./components/FilterTabs";
import Card from "./components/Card";
import BackToTop from "./components/BackToTop";
import CommandPalette from "./components/CommandPalette";
import CardDetail from "./components/CardDetail";
import SitePreview from "./components/SitePreview";
import ShortcutsDialog from "./components/ShortcutsDialog";
import {
  GithubIcon,
  KeyboardIcon,
  LayersIcon,
  MoonIcon,
  PrinterIcon,
  CopyIcon,
} from "./components/art/Icons";

import useCopy from "./hooks/useCopy";
import useScrolled from "./hooks/useScrolled";
import useTheme from "./hooks/useTheme";
import useHashRoute from "./hooks/useHashRoute";
import useHotkeys from "./hooks/useHotkeys";
import useSpotlight from "./hooks/useSpotlight";
import { panels, profile, tabs } from "./data/content";

import "./styles/tokens.css";
import "./styles/app.css";
import "./styles/cards.css";
import "./styles/overlays.css";

/** Length of the panel cross-fade; mirrored by `--swap` in app.css. */
const SWAP_MS = 170;

const isApple =
  typeof navigator !== "undefined" &&
  /mac|iphone|ipad|ipod/i.test(navigator.userAgentData?.platform || navigator.platform || "");

const MOD_LABEL = isApple ? "⌘K" : "Ctrl K";

const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

const isTab = (id) => tabs.some((t) => t.id === id);

export default function App() {
  // The URL owns which panel is open and which case study is expanded, so the
  // back button, a reload and a shared link all behave.
  const [route, navigate] = useHashRoute(isTab, tabs[0].id);
  const active = route.tab;

  const [swapping, setSwapping] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [printing, setPrinting] = useState(false);
  const [morphId, setMorphId] = useState(null);

  const { copied, failed, copy } = useCopy();
  const scrolled = useScrolled(120);
  const { pref: themePref, setTheme, cycleTheme } = useTheme();

  const timer = useRef(null);
  const bentoRef = useRef(null);

  useSpotlight(bentoRef);

  useEffect(() => () => clearTimeout(timer.current), []);

  /* ---------------------------------------------------------------------- */
  /* Panels                                                                  */
  /* ---------------------------------------------------------------------- */

  /**
   * Fade the outgoing panel before swapping. React removes the old subtree the
   * instant the route changes, so without this the content would pop — there is
   * no exit transition for free.
   */
  const changeTab = useCallback(
    (id) => {
      if (id === active) return;

      if (prefersReducedMotion()) {
        navigate({ tab: id });
        return;
      }

      setSwapping(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        navigate({ tab: id });
        setSwapping(false);
      }, SWAP_MS);
    },
    [active, navigate],
  );

  /**
   * Where the theme wipe should start when it wasn't triggered by a click —
   * a keyboard shortcut has no coordinates, and defaulting to (0, 0) wipes in
   * from the corner of the screen rather than from the control that changed.
   */
  const themeOrigin = useCallback(() => {
    const rect = document.querySelector(".themeSwitch")?.getBoundingClientRect();
    if (!rect) return { x: window.innerWidth - 60, y: 28 };
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }, []);

  const goToSection = useCallback(
    (id) => {
      changeTab(id);
      document.getElementById("content")?.scrollIntoView({
        block: "start",
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    [changeTab],
  );

  /**
   * Cards link with ordinary fragment hrefs. When a fragment names a tab, open
   * that tab through the fade instead of letting the hash change land raw — a
   * card can point at a section without knowing how tabs work.
   */
  const onContentClick = useCallback(
    (e) => {
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;

      const [tab, card] = link.getAttribute("href").slice(1).split("/");
      if (!isTab(tab)) return; // ordinary anchor; leave it alone

      e.preventDefault();
      if (card) navigate({ tab, card });
      else goToSection(tab);
    },
    [goToSection, navigate],
  );

  /* ---------------------------------------------------------------------- */
  /* Case studies                                                            */
  /* ---------------------------------------------------------------------- */

  /**
   * The card the URL is pointing at, if it has something to open. Two kinds
   * qualify — a written case study, and a live project — and they open
   * different things, so the route resolves the card and the render decides.
   */
  const routeCard = useMemo(() => {
    if (!route.card) return null;
    return (
      (panels[active] ?? []).find(
        (c) => c.id === route.card && (c.detail || c.site),
      ) ?? null
    );
  }, [route.card, active]);

  const detailCard = routeCard?.detail ? routeCard : null;
  const previewCard = routeCard?.site ? routeCard : null;

  // Keep the last card mounted while the dialog plays its exit animation —
  // otherwise closing blanks the panel out a beat before it shrinks away.
  const [lingering, setLingering] = useState(null);
  useEffect(() => {
    if (detailCard) setLingering(detailCard);
  }, [detailCard]);

  const [lingeringSite, setLingeringSite] = useState(null);
  useEffect(() => {
    if (previewCard) setLingeringSite(previewCard);
  }, [previewCard]);

  /**
   * Open a case study as a shared-element morph.
   *
   * The dance below is what makes the card appear to *become* the dialog. Both
   * elements claim the same `view-transition-name`, but never at the same time —
   * two live elements sharing a name aborts the transition outright. So:
   *
   *   1. flushSync the name onto the card, synchronously, before any snapshot;
   *   2. inside the transition callback, flushSync it off the card and open the
   *      dialog, which claims the name in the same commit;
   *   3. the browser matches old-with-name to new-with-name and tweens.
   *
   * flushSync is load-bearing in both places: React's normal batching would
   * defer the commit past the snapshot the browser takes the moment the
   * callback returns, and the transition would capture a page that hasn't
   * changed. It is the one situation where opting out of batching is the point
   * rather than a workaround.
   */
  const openDetail = useCallback(
    (card) => {
      const target = { tab: active, card: card.id };

      if (!document.startViewTransition || prefersReducedMotion()) {
        navigate(target);
        return;
      }

      flushSync(() => setMorphId(card.id));

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          setMorphId(null);
          navigate(target);
        });
      });

      // Whatever happens — finished, skipped, aborted — the card must not be
      // left holding a view-transition-name, which would promote it to its own
      // layer forever and break the next transition.
      transition.finished.catch(() => {}).finally(() => setMorphId(null));
    },
    [active, navigate],
  );

  // `replace` so a visitor who opened three case studies doesn't have to press
  // back six times to leave the page.
  const closeDetail = useCallback(
    () => navigate({ tab: active, card: null }, { replace: true }),
    [active, navigate],
  );

  const shownSite = previewCard ?? lingeringSite;

  /* ---------------------------------------------------------------------- */
  /* Printing                                                                */
  /* ---------------------------------------------------------------------- */

  /**
   * On paper the tabs are meaningless — a printout of one panel is three
   * quarters of a CV. `beforeprint` fires early enough to re-render every
   * section into the page, and Chrome's headless "save as PDF" path only emits
   * the matchMedia change, so both are wired.
   */
  useEffect(() => {
    // flushSync, not a plain setState: `beforeprint` is the browser asking for
    // the page *now*, and React's batched render would land after the snapshot
    // has already been taken — printing whichever single panel happened to be
    // open, which is the bug this whole branch exists to avoid.
    const before = () => flushSync(() => setPrinting(true));
    const after = () => setPrinting(false);

    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);

    const mq = window.matchMedia?.("print");
    const onChange = (e) => setPrinting(e.matches);
    mq?.addEventListener?.("change", onChange);

    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
      mq?.removeEventListener?.("change", onChange);
    };
  }, []);

  /* ---------------------------------------------------------------------- */
  /* Commands + shortcuts                                                    */
  /* ---------------------------------------------------------------------- */

  /**
   * Page actions for the palette. They sit alongside the content entries and
   * are ranked by the same matcher, so "dark" finds the theme command and
   * "orders" finds the card — one list, one ranking, no mode to switch between.
   */
  const actions = useMemo(
    () => [
      {
        id: "action:theme",
        type: "action",
        group: "Commands",
        title: "Toggle theme",
        subtitle: "Cycle system, light and dark",
        keywords: "dark light mode colour scheme appearance night",
        icon: <MoonIcon size={13} />,
        hint: "D",
        boost: 60,
        fields: { title: 1.6, subtitle: 1, keywords: 1.2 },
        run: () => cycleTheme(themeOrigin()),
      },
      {
        id: "action:copy-email",
        type: "action",
        group: "Commands",
        title: "Copy email address",
        subtitle: profile.email,
        keywords: "contact mail hire reach get in touch",
        icon: <CopyIcon size={13} />,
        hint: "C",
        boost: 60,
        fields: { title: 1.6, subtitle: 1.2, keywords: 1.2 },
        run: () => copy(profile.email),
      },
      {
        id: "action:expand-all",
        type: "action",
        group: "Commands",
        title: "Print or save as PDF",
        subtitle: "Every section, laid out for paper",
        keywords: "print pdf cv resume download export",
        icon: <PrinterIcon size={13} />,
        boost: 40,
        fields: { title: 1.6, subtitle: 1, keywords: 1.2 },
        run: () => window.print(),
      },
      {
        id: "action:github",
        type: "action",
        group: "Commands",
        title: "Open GitHub",
        subtitle: "Source and side projects",
        keywords: "code repos git source",
        icon: <GithubIcon size={13} />,
        boost: 30,
        fields: { title: 1.6, subtitle: 1, keywords: 1.2 },
        run: () => window.open(profile.github, "_blank", "noopener,noreferrer"),
      },
      {
        id: "action:shortcuts",
        type: "action",
        group: "Commands",
        title: "Keyboard shortcuts",
        subtitle: "Everything this page can do from the keyboard",
        keywords: "keys hotkeys help bindings",
        icon: <KeyboardIcon size={13} />,
        hint: "?",
        boost: 20,
        fields: { title: 1.6, subtitle: 1, keywords: 1.2 },
        run: () => setShortcutsOpen(true),
      },
      {
        id: "action:top",
        type: "action",
        group: "Commands",
        title: "Back to top",
        subtitle: "Return to the profile",
        keywords: "scroll up home start",
        icon: <LayersIcon size={13} />,
        hint: "G",
        boost: 10,
        fields: { title: 1.6, subtitle: 1, keywords: 1.2 },
        run: () =>
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" }),
      },
    ],
    [copy, cycleTheme, themeOrigin],
  );

  /** Sections are reachable by number, in the order they appear in the tab row. */
  const numberKeys = useMemo(
    () =>
      Object.fromEntries(
        tabs.map((tab, i) => [String(i + 1), () => goToSection(tab.id)]),
      ),
    [goToSection],
  );

  useHotkeys(
    useMemo(
      () => ({
        ...numberKeys,
        // The one binding that works from anywhere: it has to reach inside the
        // palette's own search field to close it, and inside the case-study
        // dialog to search from there.
        "mod+k": {
          run: () => setPaletteOpen((o) => !o),
          allowInInput: true,
          allowInDialog: true,
        },
        d: () => cycleTheme(themeOrigin()),
        c: () => copy(profile.email),
        g: () =>
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" }),
        "shift+?": () => setShortcutsOpen(true),
        "?": () => setShortcutsOpen(true),
      }),
      [numberKeys, copy, cycleTheme, themeOrigin],
    ),
  );

  /* ---------------------------------------------------------------------- */

  /**
   * A palette result is either a section or a single card. Cards open their
   * case study; sections just open and scroll. Both go through the URL, so a
   * palette jump is as linkable and as reversible as clicking a tab.
   */
  const onPaletteNavigate = useCallback(
    ({ tab, card }) => {
      if (card) navigate({ tab, card });
      else goToSection(tab);
    },
    [goToSection, navigate],
  );

  const activeTab = tabs.find((t) => t.id === active);
  const shownDetail = detailCard ?? lingering;
  const detailSection = tabs.find((t) => t.id === active);

  const renderPanel = (id) => (
    <section
      className={`bento${swapping && id === active ? " bento--swapping" : ""}`}
      id={`panel-${id}`}
      role="tabpanel"
      aria-labelledby={`tab-${id}`}
      tabIndex={-1}
      /* Remount on change so cards replay their reveal rather than swapping
         content underneath an already-visible card. */
      key={id}>
      {(panels[id] ?? []).map((card, i) => (
        <Card
          key={card.id}
          card={card}
          index={i}
          copied={copied}
          onCopy={copy}
          onExpand={openDetail}
          morphing={morphId === card.id}
        />
      ))}
    </section>
  );

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <Header
        email={profile.email}
        copied={copied}
        failed={failed}
        onCopy={copy}
        scrolled={scrolled}
        themePref={themePref}
        onTheme={setTheme}
        onOpenPalette={() => setPaletteOpen(true)}
        shortcut={MOD_LABEL}
      />

      <main id="top" onClick={onContentClick}>
        <ProfileHero profile={profile} />
        <FilterTabs tabs={tabs} active={active} onChange={changeTab} />

        <div className="shell" id="content" ref={bentoRef}>
          <p className="sr-only" role="status">
            Showing {activeTab?.label}
          </p>

          {/* On paper every section is printed in order, each under its own
              heading; on screen only the open one exists. */}
          {printing
            ? tabs.map((tab) => (
                <div className="printSection" key={tab.id}>
                  <h2 className="printSection__title">{tab.label}</h2>
                  {renderPanel(tab.id)}
                </div>
              ))
            : renderPanel(active)}
        </div>

        <footer className="shell footer">
          <div className="footer__links">
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.github} rel="noreferrer">
              GitHub
            </a>
            <button
              type="button"
              className="footer__button"
              onClick={() => setShortcutsOpen(true)}>
              Shortcuts
            </button>
            <a href="#top">Back to top</a>
          </div>
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with React and Vite —
            no UI framework, no animation library.
          </p>
        </footer>
      </main>

      <BackToTop visible={scrolled} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={onPaletteNavigate}
        actions={actions}
      />

      <SitePreview
        site={shownSite?.site}
        open={Boolean(previewCard)}
        onClose={closeDetail}
      />

      <CardDetail
        card={shownDetail}
        section={detailSection}
        open={Boolean(detailCard)}
        onClose={closeDetail}
        onCopyLink={copy}
        copied={copied}
      />

      <ShortcutsDialog open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
    </>
  );
}
