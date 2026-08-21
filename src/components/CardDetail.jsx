import { useEffect, useRef } from "react";

import useDialog from "../hooks/useDialog";
import { ArrowLink } from "./CardBodies";
import { CheckIcon, CloseIcon, CopyIcon } from "./art/Icons";

/**
 * The case study behind a card.
 *
 * Cards are deliberately terse — a bento that explains itself in full is a wall
 * of text — so the depth lives here and is opened on demand. Only cards that
 * carry a `detail` block are expandable; the rest have nothing more to say and
 * shouldn't advertise that they do.
 *
 * The dialog is addressable: opening it writes `#work/work-commerce` to the
 * URL, so a case study can be linked to directly and the back button closes it
 * (see useHashRoute). The header's copy button hands over that exact URL.
 *
 * `view-transition-name` on the panel pairs with the same name on the card that
 * opened it — with both present during a `startViewTransition`, the browser
 * matches them and morphs one into the other. That's the whole trick: no FLIP
 * maths, no measuring, no cloned ghost element.
 */
export default function CardDetail({ card, section, open, onClose, onCopyLink, copied }) {
  const ref = useDialog(open, onClose, { exitMs: 220 });
  const bodyRef = useRef(null);

  // Reopening on a different card must not inherit the last one's scroll.
  useEffect(() => {
    if (open) bodyRef.current?.scrollTo({ top: 0 });
  }, [open, card?.id]);

  const detail = card?.detail;
  const shareUrl =
    typeof window !== "undefined" && card
      ? `${window.location.origin}${window.location.pathname}#${section?.id}/${card.id}`
      : "";

  return (
    <dialog
      className="detail"
      ref={ref}
      aria-labelledby={card ? "detail-title" : undefined}
      aria-label={card ? undefined : "Case study"}>
      {card && (
        <article
          className="detail__panel"
          /* Paired with the card's own name for the morph; see above. */
          style={{ viewTransitionName: `card-${card.id}` }}>
          <header className="detail__head">
            <div className="detail__heading">
              <p className="detail__eyebrow">{section?.label ?? "Detail"}</p>
              <h2 className="detail__title" id="detail-title">
                {card.title ?? card.caption}
              </h2>
            </div>

            <div className="detail__tools">
              <button
                type="button"
                className={`detail__tool${copied === shareUrl ? " is-copied" : ""}`}
                onClick={() => onCopyLink(shareUrl)}
                aria-label="Copy a direct link to this case study">
                {copied === shareUrl ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                <span className="detail__toolLabel">
                  {copied === shareUrl ? "Copied" : "Copy link"}
                </span>
              </button>

              <button
                type="button"
                className="detail__tool detail__tool--icon"
                onClick={onClose}
                aria-label="Close case study">
                <CloseIcon />
              </button>
            </div>
          </header>

          <div className="detail__body" ref={bodyRef}>
            {detail?.summary && <p className="detail__lede">{detail.summary}</p>}

            {(detail?.role || detail?.period || detail?.scope) && (
              <dl className="detail__meta">
                {detail.role && (
                  <div>
                    <dt>Role</dt>
                    <dd>{detail.role}</dd>
                  </div>
                )}
                {detail.period && (
                  <div>
                    <dt>Period</dt>
                    <dd>{detail.period}</dd>
                  </div>
                )}
                {detail.scope && (
                  <div>
                    <dt>Scope</dt>
                    <dd>{detail.scope}</dd>
                  </div>
                )}
              </dl>
            )}

            {detail?.metrics?.length > 0 && (
              <ul className="detail__figures">
                {detail.metrics.map((m) => (
                  <li key={m.label}>
                    <span className="detail__figure">{m.value}</span>
                    <span className="detail__figureLabel">{m.label}</span>
                  </li>
                ))}
              </ul>
            )}

            {detail?.sections?.map((s) => (
              <section className="detail__section" key={s.h}>
                <h3 className="detail__h">{s.h}</h3>
                {s.p && <p className="detail__p">{s.p}</p>}
                {s.list && (
                  <ul className="detail__bullets">
                    {s.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {detail?.stack?.length > 0 && (
              <section className="detail__section">
                <h3 className="detail__h">Built with</h3>
                <ul className="detail__stack">
                  {detail.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </section>
            )}

            {detail?.links?.length > 0 && (
              <p className="detail__links">
                {detail.links.map((l) => (
                  <ArrowLink href={l.href} key={l.href}>
                    {l.label}
                  </ArrowLink>
                ))}
              </p>
            )}
          </div>
        </article>
      )}
    </dialog>
  );
}
