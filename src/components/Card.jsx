import useReveal from "../hooks/useReveal";
import useParallax from "../hooks/useParallax";
import {
  ArrowLink,
  BadgeBody,
  ChartBody,
  CircuitBody,
  CodeBody,
  CtaBody,
  DegreeBody,
  EndpointsBody,
  FolderBody,
  LockupBody,
  LoyacBody,
  MetricsBody,
  MonogramBody,
  PaletteBody,
  PhoneBody,
  ProseBody,
  RoleBody,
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

export default function Card({ card, index = 0, copied, onCopy }) {
  const [ref, shown] = useReveal();
  const parallaxRef = useParallax();
  const { md, sm } = responsiveSpans(card.w, card.kind);

  const classes = [
    "card",
    `card--${card.kind}`,
    card.outlined && "card--outlined",
    card.onDark && "card--onDark",
    FLUSH.has(card.kind) && "card--flush",
    PARALLAX.has(card.kind) && "card--parallax",
    "card--lift",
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
    </article>
  );
}

function renderBody(card, { copied, onCopy, shown }) {
  switch (card.kind) {
    case "folder":
      return <FolderBody pills={card.pills} tabColor={card.tabColor} />;
    case "role":
      return <RoleBody title={card.title} caption={card.caption} />;
    case "prose":
      return (
        <ProseBody title={card.title} text={card.text} icon={card.icon} link={card.link} />
      );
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
