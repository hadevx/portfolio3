import { useCallback, useEffect, useRef, useState } from "react";

import Header from "./components/Header";
import ProfileHero from "./components/ProfileHero";
import FilterTabs from "./components/FilterTabs";
import Card from "./components/Card";
import BackToTop from "./components/BackToTop";
import useCopy from "./hooks/useCopy";
import useScrolled from "./hooks/useScrolled";
import { panels, profile, tabs } from "./data/content";

import "./styles/tokens.css";
import "./styles/app.css";
import "./styles/cards.css";

/** Length of the panel cross-fade; mirrored by `--swap` in app.css. */
const SWAP_MS = 170;

export default function App() {
  // One section is always open; the first tab is the landing view.
  const [active, setActive] = useState(tabs[0].id);
  const [swapping, setSwapping] = useState(false);
  const { copied, failed, copy } = useCopy();
  const scrolled = useScrolled(120);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  /**
   * Fade the outgoing panel before swapping. React removes the old subtree the
   * instant `active` changes, so without this the content would pop — there is
   * no exit transition for free.
   */
  const changeTab = useCallback(
    (id) => {
      if (id === active) return;

      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        setActive(id);
        return;
      }

      setSwapping(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        setActive(id);
        setSwapping(false);
      }, SWAP_MS);
    },
    [active],
  );

  /**
   * Cards link with ordinary fragment hrefs. When a fragment names a tab, open
   * that tab instead of letting the browser hunt for an element that isn't
   * there — a card can point at a section without knowing how tabs work.
   */
  const onContentClick = useCallback(
    (e) => {
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;

      const id = link.getAttribute("href").slice(1);
      if (!tabs.some((t) => t.id === id)) return; // ordinary anchor; leave it alone

      e.preventDefault();
      changeTab(id);

      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      document
        .getElementById("content")
        ?.scrollIntoView({ block: "start", behavior: reduced ? "auto" : "smooth" });
    },
    [changeTab],
  );

  const cards = panels[active] ?? [];
  const activeTab = tabs.find((t) => t.id === active);

  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <Header email={profile.email} copied={copied} failed={failed} onCopy={copy} scrolled={scrolled} />

      <main id="top" onClick={onContentClick}>
        <ProfileHero profile={profile} />
        <FilterTabs tabs={tabs} active={active} onChange={changeTab} />

        <div className="shell" id="content">
          <p className="sr-only" role="status">
            Showing {activeTab?.label}
          </p>

          <section
            className={`bento${swapping ? " bento--swapping" : ""}`}
            id={`panel-${active}`}
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            tabIndex={-1}
            /* Remount on change so cards replay their reveal rather than
               swapping content underneath an already-visible card. */
            key={active}>
            {cards.map((card, i) => (
              <Card key={card.id} card={card} index={i} copied={copied} onCopy={copy} />
            ))}
          </section>
        </div>

        <footer className="shell footer">
          <div className="footer__links">
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.github} rel="noreferrer">
              GitHub
            </a>
            <a href="#top">Back to top</a>
          </div>
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with React and Vite.
          </p>
        </footer>
      </main>

      <BackToTop visible={scrolled} />
    </>
  );
}
