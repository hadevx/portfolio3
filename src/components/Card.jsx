import useReveal from "../hooks/useReveal";
import useParallax from "../hooks/useParallax";
import { ArrowUpRight, ExpandIcon, PlayIcon } from "./art/Icons";
import {
  ArrowLink,
  AwardBody,
  BadgeBody,
  ChartBody,
  CircuitBody,
  CodeBody,
  CtaBody,
  DegreeBody,
  EndpointsBody,
  ExperienceBody,
  FolderBody,
  LockupBody,
  LoyacBody,
  MetricsBody,
  MonogramBody,
  PaletteBody,
  PhoneBody,
  ProseBody,
  RoleBody,
  SiteBody,
  StackBody,
  StickersBody,
  TableBody,
  TemplatesBody,
  ThemesBody,
  WashBody,
} from "./CardBodies";

/**
 * Cards whose content is mostly prose need the full width of the phone grid —
 * a paragraph in a 140px column becomes a ladder of two-word lines.
 */
const FULL_WIDTH_ON_PHONE = new Set([
  "prose",
  "role",
  "table",
  "templates",
  "phone",
  "stickers",
  "code",
  "endpoints",
  "stack",
  "chart",
  "themes",
  "loyac",
  "degree",
  "experience",
  "award",
  "site",
]);

/** Cards whose artwork runs to the edge. */
const FLUSH = new Set(["wash"]);

/** Large artwork that drifts slightly with the pointer. Text-heavy cards are
 *  excluded — moving a paragraph under the cursor reads as a glitch. */
const PARALLAX = new Set(["circuit", "wash", "loyac", "badge", "monogram", "degree"]);

/**
 * Column spans are authored against the 12-column desktop grid. Narrower grids
 * derive theirs rather than each card hand-declaring three sets: an 8-column
 * tablet keeps the proportions, and a 2-column phone only decides half or full.
 */
function responsiveSpans(w, kind) {
  const md = Math.max(2, Math.min(8, Math.round((w * 8) / 12)));
  const sm = FULL_WIDTH_ON_PHONE.has(kind) || w >= 4 ? 2 : 1;
  return { md, sm };
}

export default function Card({ card, index = 0, copied, onCopy, onExpand, morphing }) {
  const [ref, shown] = useReveal();
  const parallaxRef = useParallax();
  const { md, sm } = responsiveSpans(card.w, card.kind);
  // A live project opens a running copy of itself; a case study opens prose.
  // Both go through `onExpand`, which routes on which field the card carries.
  const previewable = Boolean(card.site) && typeof onExpand === "function";
  const expandable = Boolean(card.detail) && typeof onExpand === "function";
  // A plain whole-tile link, for cards that really do just go somewhere.
  const linked = Boolean(card.href) && !previewable;

  const classes = [
    "card",
    `card--${card.kind}`,
    card.outlined && "card--outlined",
    card.onDark && "card--onDark",
    FLUSH.has(card.kind) && "card--flush",
    PARALLAX.has(card.kind) && "card--parallax",
    "card--lift",
    expandable && "card--expandable",
    previewable && "card--previewable",
    linked && "card--linked",
    "reveal",
    shown && "reveal--in",
  ]
    .filter(Boolean)
    .join(" ");

  const style = {
    "--cs": card.col,
    "--cw": card.w,
    "--rs": card.row,
    "--rh": card.h,
    "--cw-md": md,
    "--rh-md": card.h,
    "--cw-sm": sm,
    // Stagger the reveal along the row, capped so late cards aren't left waiting.
    "--reveal-delay": `${Math.min(index * 45, 320)}ms`,
    background: card.bg || undefined,
    /* Half of a shared-element morph: the dialog that opens from this card
       carries the same name, and the browser tweens between the two. Set only
       for the one frame the transition is captured on — two elements sharing a
       view-transition-name at once aborts the whole transition. */
    viewTransitionName: morphing ? `card-${card.id}` : undefined,
  };

  // One node, two refs: reveal observes it, parallax listens on it.
  const setRefs = (node) => {
    ref.current = node;
    if (PARALLAX.has(card.kind)) parallaxRef.current = node;
  };

  return (
    <article ref={setRefs} className={classes} style={style}>
      <div className="card__body">{renderBody(card, { copied, onCopy, shown })}</div>

      {/* The role card lays its own caption out beside the mark. */}
      {card.caption && card.kind !== "role" && (
        <p className="card__caption">
          {card.captionLink ? (
            <ArrowLink href={card.captionLink}>{card.caption}</ArrowLink>
          ) : (
            card.caption
          )}
        </p>
      )}

      {card.kind === "palette" && card.link && (
        <p className="card__caption">
          <ArrowLink href={card.link.href}>{card.link.label}</ArrowLink>
        </p>
      )}

      {/*
        A card with an `href` is a link end to end.

        One anchor stretched over the tile, rather than wrapping the whole card
        in an `<a>`: wrapping puts every heading, paragraph and image inside the
        link, so a screen reader reads the entire card as the link's name. This
        way the name is one deliberate sentence, and the tile is still clickable
        anywhere. It only works because linked cards hold nothing else
        interactive — the moment one does, the overlay would swallow it.
      */}
      {linked && (
        <a
          className="card__link"
          href={card.href}
          target="_blank"
          rel="noreferrer"
          aria-label={card.hrefLabel ?? `${card.title} — opens in a new tab`}>
          <span className="card__linkGlyph" aria-hidden>
            <ArrowUpRight size={12} />
          </span>
        </a>
      )}

      {/*
        A live project gets two controls, not one: the tile opens the site
        running inside this page, and the corner link goes to the real thing in
        a new tab. Two jobs, two named controls — one control that guessed which
        you meant would be wrong half the time.

        The button is a sibling of the link rather than its parent: a link
        nested inside a button is invalid, and browsers disagree about which one
        a click belongs to.
      */}
      {previewable && (
        <button
          type="button"
          className="card__preview"
          onClick={() => onExpand(card)}
          aria-label={`Open ${card.site.name} — a live preview of ${card.site.domain}`}>
          {/* Icon only, and it lives over the screen. The mockup is the card;
              a worded badge on top of it was the one thing spoiling that. */}
          <span className="card__previewCue" aria-hidden>
            <PlayIcon size={15} />
          </span>
        </button>
      )}

      {/* Only cards with a written case study behind them offer to open one.
          Always in the tab order — revealing the control on hover alone would
          hide the deepest content on the page from anyone on a keyboard. */}
      {expandable && (
        <button
          type="button"
          className="card__expand"
          onClick={() => onExpand(card)}
          aria-label={`Read the case study: ${card.title ?? card.caption}`}>
          <ExpandIcon />
        </button>
      )}
    </article>
  );
}

function renderBody(card, { copied, onCopy, shown }) {
  switch (card.kind) {
    case "folder":
      return <FolderBody pills={card.pills} />;
    case "role":
      return <RoleBody title={card.title} caption={card.caption} />;
    case "prose":
      return (
        <ProseBody title={card.title} text={card.text} icon={card.icon} link={card.link} />
      );
    case "award":
      return (
        <AwardBody
          eyebrow={card.eyebrow}
          title={card.title}
          text={card.text}
          meta={card.meta}
        />
      );
    case "site":
      return <SiteBody site={card.site} />;
    case "circuit":
      return <CircuitBody />;
    case "loyac":
      return <LoyacBody title={card.title} text={card.text} link={card.link} />;
    case "monogram":
      return <MonogramBody link={card.link} />;
    case "badge":
      return <BadgeBody />;
    case "degree":
      return (
        <DegreeBody
          image={card.image}
          title={card.title}
          school={card.school}
          text={card.text}
        />
      );
    case "experience":
      return (
        <ExperienceBody
          eyebrow={card.eyebrow}
          title={card.title}
          text={card.text}
          image={card.image}
          monogram={card.monogram}
          meta={card.meta}
        />
      );
    case "palette":
      return <PaletteBody copied={copied} onCopy={onCopy} />;
    case "themes":
      return <ThemesBody />;
    case "wash":
      return <WashBody variant={card.variant} />;
    case "chart":
      return <ChartBody active={shown} />;
    case "cta":
      return <CtaBody dark={card.dark} />;
    case "lockup":
      return <LockupBody />;
    case "stack":
      return <StackBody title={card.title} groups={card.groups} />;
    case "metrics":
      return <MetricsBody metrics={card.metrics} active={shown} />;
    case "code":
      return <CodeBody lines={card.lines} />;
    case "endpoints":
      return <EndpointsBody />;
    case "stickers":
      return <StickersBody />;
    case "phone":
      return <PhoneBody />;
    case "table":
      return <TableBody />;
    case "templates":
      return <TemplatesBody />;
    default:
      return null;
  }
}
