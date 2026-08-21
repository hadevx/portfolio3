import { useCallback, useEffect, useRef, useState } from "react";

import useDialog from "../hooks/useDialog";
import { ArrowUpRight, CloseIcon, MonitorIcon } from "./art/Icons";

/**
 * Viewport presets. The width is what the framed site actually renders at — not
 * a visual crop — so the site's own media queries fire and you are looking at
 * its real mobile layout, not a squashed desktop one.
 */
const DEVICES = [
  { id: "desktop", label: "Desktop", width: 1440, height: 900 },
  { id: "tablet", label: "Tablet", width: 834, height: 1112 },
  { id: "phone", label: "Phone", width: 390, height: 844 },
];

/**
 * The live site, running inside the portfolio.
 *
 * The card's screenshot says "this exists"; this says "and here it is". The
 * page is loaded for real in an iframe at a chosen viewport width and scaled to
 * fit the dialog, which is the same trick a browser's device toolbar uses:
 * render at the logical size, then `transform: scale()` the result. Scaling the
 * *iframe element* rather than resizing it is the whole point — resizing would
 * just be a narrow window, where this keeps the site at, say, 1440px and shows
 * you what that actually looks like.
 *
 * The frame is only mounted while the dialog is open. Three live third-party
 * pages running behind a closed dialog is exactly the kind of thing that makes
 * a portfolio feel heavy.
 */
export default function SitePreview({ site, open, onClose }) {
  const [device, setDevice] = useState(DEVICES[0]);
  const [scale, setScale] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);

  const stageRef = useRef(null);
  const dialogRef = useDialog(open, onClose, { exitMs: 220 });

  // Fresh state per site, and back to desktop each time it opens.
  useEffect(() => {
    if (!open) return;
    setDevice(DEVICES[0]);
    setLoaded(false);
    setSlow(false);
  }, [open, site?.id]);

  /*
   * Fit the chosen viewport inside whatever room the dialog has, on both axes,
   * and never scale up past 1:1 — a 390px phone blown up to 900px wide would be
   * a lie about how the site looks.
   */
  const measure = useCallback(() => {
    const node = stageRef.current;
    if (!node) return;
    const { width, height } = node.getBoundingClientRect();
    setScale(Math.min(1, width / device.width, height / device.height));
  }, [device]);

  useEffect(() => {
    if (!open) return;
    measure();
    const node = stageRef.current;
    if (!node) return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [open, measure]);

  /*
   * A site that refuses to be framed still fires `onLoad` — it just fires with
   * a browser error page we cannot read across origins. So there is no reliable
   * way to detect the refusal; the honest thing is a timer that offers the way
   * out rather than a claim about what went wrong.
   */
  useEffect(() => {
    if (!open || loaded) return;
    const timer = setTimeout(() => setSlow(true), 9000);
    return () => clearTimeout(timer);
  }, [open, loaded, site?.id]);

  return (
    <dialog className="preview" ref={dialogRef} aria-label={site ? `${site.name} — live preview` : "Live preview"}>
      {site && (
        <div className="preview__panel">
          <header className="preview__chrome">
            <span className="preview__lights" aria-hidden>
              <i />
              <i />
              <i />
            </span>

            <span className="preview__url" title={site.href}>
              {site.domain}
            </span>

            <div className="preview__devices" role="radiogroup" aria-label="Viewport size">
              {DEVICES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  role="radio"
                  aria-checked={device.id === d.id}
                  tabIndex={device.id === d.id ? 0 : -1}
                  className="preview__device"
                  onClick={() => setDevice(d)}>
                  {d.label}
                  <span className="preview__deviceW" aria-hidden>
                    {d.width}
                  </span>
                </button>
              ))}
            </div>

            <a
              className="preview__out"
              href={site.href}
              target="_blank"
              rel="noreferrer">
              Open site
              <ArrowUpRight size={11} />
            </a>

            <button
              type="button"
              className="preview__close"
              onClick={onClose}
              aria-label="Close preview">
              <CloseIcon />
            </button>
          </header>

          <div className="preview__stage" ref={stageRef}>
            {/*
              Two boxes, and the outer one is load-bearing.

              A `transform` scales what you see but not what the element
              *occupies* — the scaler still takes 1440×900 of layout, so on its
              own it overflows the dialog and the centring has nothing sensible
              to centre. The wrapper is sized to the scaled result, and the
              scaler is positioned inside it and scaled from its top-left, so
              layout and pixels agree.
            */}
            <div
              className="preview__fit"
              style={{
                "--w": device.width,
                "--h": device.height,
                "--s": scale,
              }}>
              <div className="preview__scaler">
                <iframe
                  /* Keyed on the site so switching projects loads the new one,
                     but *not* on the device — changing width must not throw the
                     loaded page away and start again. */
                  key={site.id}
                  className="preview__frame"
                  src={site.href}
                  title={`${site.name} — live site`}
                  onLoad={() => setLoaded(true)}
                  /* No `allow-top-navigation`: without it a framed page cannot
                     navigate the portfolio out from under the visitor. The rest
                     is what an ordinary web app needs to actually run. */
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                />
              </div>
            </div>

            {!loaded && (
              <p className="preview__status" role="status">
                <MonitorIcon size={16} />
                <span>Loading {site.domain}…</span>
              </p>
            )}
          </div>

          <footer className="preview__foot">
            <span>
              Live site, running inside this page — scroll and click inside the
              frame.
            </span>
            {slow && !loaded && (
              <span className="preview__slow">
                Taking a while.{" "}
                <a href={site.href} target="_blank" rel="noreferrer">
                  Open it in a new tab instead ↗
                </a>
              </span>
            )}
          </footer>
        </div>
      )}
    </dialog>
  );
}
