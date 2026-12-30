import Monogram from "./art/Monogram";
import MacFolder from "./art/MacFolder";
import LaurelSeal from "./art/LaurelSeal";
import CircuitArt from "./art/CircuitArt";
import LoyacLogo from "./art/LoyacLogo";
import useCountUp from "../hooks/useCountUp";
import MiniChart from "./art/MiniChart";
import DegreeSeal from "./art/DegreeSeal";
import { Mark, Lockup } from "./art/BrandMark";
import { GradientWash, BlobCharacter, GradientSticker } from "./art/Graphics";
import {
  ArrowUpRight,
  BoltIcon,
  CheckIcon,
  ChevronDown,
  FilterIcon,
  GridIcon,
  PencilIcon,
} from "./art/Icons";
import {
  brandPalette,
  endpoints,
  marketplaceCards,
  orderRows,
  uiThemes,
} from "../data/content";

/* -------------------------------------------------------------------------- */

export function ArrowLink({ href = "#", children }) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  return (
    <a
      className="arrow-link"
      href={href}
      {...(external ? { rel: "noreferrer" } : {})}>
      <span>{children}</span>
      <span className="arrow-link__glyph" aria-hidden>
        <ArrowUpRight />
      </span>
    </a>
  );
}

/**
 * Section marker, drawn as a macOS folder.
 *
 * The folder is the card — art fills the tile edge to edge and the pills sit on
 * its front panel, which is why this body has no background colour of its own.
 */
export function FolderBody({ pills = [] }) {
  return (
    <>
      <MacFolder />
      <div className="folder__pills">
        {pills.map((p) => (
          <span className="pill" key={p}>
            {p}
          </span>
        ))}
      </div>
    </>
  );
}

/** The "what I do" statement. Set large — it is a headline, not a label. */
export function RoleBody({ title, caption }) {
  return (
    <div className="role">
      <h3 className="role__title">{title}</h3>
      <div className="role__foot">
        <span className="card__caption role__caption">{caption}</span>
        <Mark size={26} />
      </div>
    </div>
  );
}

export function ProseBody({ title, text, icon, link }) {
  return (
    <>
      {icon === "pencil" && (
        <span className="card__icon" aria-hidden>
          <PencilIcon />
        </span>
      )}
      {/* A short rule above the heading. Editorial furniture, but it also gives
          the eye somewhere to land on a card that is otherwise a wall of text,
          and it wipes in with the reveal. */}
      {title && <span className="card__rule" aria-hidden />}
      {title && <h3 className="card__title">{title}</h3>}
      {text && (
        <p className="card__text" style={{ marginTop: title ? 8 : 0 }}>
          {text}
        </p>
      )}
      {link && (
        <p className="card__linkRow">
          <ArrowLink href={link.href}>{link.label}</ArrowLink>
        </p>
      )}
    </>
  );
}

/** Scholarship card: the LOYAC mark animates in beside the citation. */
export function LoyacBody({ title, text, link }) {
  return (
    <div className="loyacCard">
      <div className="loyacCard__mark">
        <LoyacLogo />
      </div>
      <span className="loyacCard__rule" aria-hidden />
      <div className="loyacCard__copy">
        <h3 className="card__title">{title}</h3>
        {text && <p className="card__text">{text}</p>}
        {link && (
          <p className="card__linkRow">
            <ArrowLink href={link.href}>{link.label}</ArrowLink>
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * The headline award.
 *
 * Everything here is doing one job: making a single sentence feel like the
 * thing it describes. The seal, the light behind it, the foil that crosses the
 * headline once and the meta row underneath are all deliberately more than a
 * prose card would carry — this is the one card on the page that earns it.
 */
export function AwardBody({ eyebrow, title, text, meta = [] }) {
  return (
    <div className="award">
      <div className="award__sealWrap">
        {/* Rays and sparkles are painted by CSS on this wrapper; only the seal
            itself is markup. */}
        <span className="award__rays" aria-hidden />
        <LaurelSeal />
        <span className="award__spark award__spark--1" aria-hidden />
        <span className="award__spark award__spark--2" aria-hidden />
        <span className="award__spark award__spark--3" aria-hidden />
      </div>

      <div className="award__copy">
        {eyebrow && <p className="award__eyebrow">{eyebrow}</p>}
        <h3 className="award__title">{title}</h3>
        {text && <p className="award__text">{text}</p>}

        {meta.length > 0 && (
          <dl className="award__meta">
            {meta.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}

/**
 * A live project, shown as the device it runs on.
 *
 * Nothing but the mockup: no name, no description, no label over the screen.
 * The screenshot is the whole statement, and a caption would only say in words
 * what the picture already says. The site's name still lives on the card record
 * for the palette to search and for the button's accessible name — it is
 * unlabelled to look at, not to a screen reader.
 *
 * The screen carries the capture's exact aspect (iPad Pro 11" landscape, which
 * is what `npm run shots` captures at), so the page fills the bezel with nothing
 * cropped. The bezel is sized in percentages of the device's own width, so the
 * proportions hold at any tile size.
 */
export function SiteBody({ site }) {
  if (!site) return null;

  return (
    <div className="ipadWrap">
      <div className="ipad">
        <span className="ipad__camera" aria-hidden />
        <div className="ipad__screen">
          <img
            className="ipad__shot"
            src={`${import.meta.env.BASE_URL}${site.shot}`}
            /* Empty alt: the button wrapping this tile is already named for the
               site, so describing the picture as well says it twice. */
            alt=""
            loading="lazy"
            decoding="async"
            width="1194"
            height="834"
          />
        </div>
      </div>
    </div>
  );
}

export function CircuitBody() {
  return (
    <div className="fillArt">
      <CircuitArt className="fillArt__svg" />
    </div>
  );
}

export function MonogramBody({ link }) {
  return (
    <>
      <div className="monogramCard">
        {/* Construction guides, the way a mark is presented in a brand manual:
            baseline, x-height, cap-height and a centre line. Drawn in CSS from
            gradients, so there is no second SVG to keep aligned. */}
        <span className="monogramCard__guides" aria-hidden />
        {/* Writes itself on when the card is revealed. */}
        <Monogram height={74} draw />
      </div>
      {link && (
        <p className="card__linkRow">
          <ArrowLink href={link.href}>{link.label}</ArrowLink>
        </p>
      )}
    </>
  );
}

export function BadgeBody() {
  return (
    <div className="badgeCard">
      {/* Sized to fill its tile; the CSS caps it at the card's inner width, so
          this is an upper bound rather than a fixed size. */}
      <DegreeSeal size={200} />
    </div>
  );
}

/**
 * Degree card: the university logo beside the award.
 *
 * The logo names the institution, but only at a size no one can read — the
 * `school` line beside it is what actually carries that. So the image is
 * decorative and its alt is empty; otherwise a screen reader announces the
 * university twice.
 */
export function DegreeBody({ image, title, school, text }) {
  return (
    <div className="degreeCard">
      <span className="degreeCard__logo">
        {/* Not lazy: this card sits at the top of its panel, and the panel is
            only mounted once the tab is opened — deferring the fetch just
            leaves a visible hole where the logo should already be. */}
        <img src={image} alt="" decoding="async" />
      </span>
      <div className="degreeCard__copy">
        <h3 className="card__title">{title}</h3>
        {school && <p className="degreeCard__school">{school}</p>}
        {text && <p className="card__text">{text}</p>}
      </div>
    </div>
  );
}

/**
 * A place I have worked, set like a line on a CV: the company's mark, who they
 * are, and the particulars down the side.
 *
 * The mark sits in the same white chip the degree card gives the AUK logo, so
 * an official logo (`image`) can replace the initials (`monogram`) without the
 * layout noticing. Either way it is decorative — the heading beside it already
 * names the company, and a screen reader should not hear it twice.
 */
export function ExperienceBody({ eyebrow, title, text, image, monogram, meta = [] }) {
  return (
    <div className="experience">
      <span
        className={`experience__mark${image ? " experience__mark--logo" : ""}`}
        aria-hidden>
        {image ? (
          <img src={image} alt="" decoding="async" />
        ) : (
          <span
            className={`experience__initials${
              monogram?.length > 2 ? " experience__initials--long" : ""
            }`}>
            {monogram}
          </span>
        )}
      </span>

      <div className="experience__copy">
        {eyebrow && <p className="experience__eyebrow">{eyebrow}</p>}
        <h3 className="experience__title">{title}</h3>
        {text && <p className="card__text experience__text">{text}</p>}
      </div>

      {meta.length > 0 && (
        <dl className="experience__meta">
          {meta.map((m, i) => (
            <div key={m.label} style={{ "--i": i }}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

/** Swatches copy their hex on click. */
export function PaletteBody({ copied, onCopy }) {
  return (
    <ul className="palette">
      {brandPalette.map((sw) => {
        const isCopied = copied === sw.hex;
        return (
          <li key={sw.hex}>
            <button
              type="button"
              className="palette__chip"
              style={{ background: sw.hex }}
              onClick={() => onCopy(sw.hex)}
              aria-label={`Copy ${sw.name} ${sw.hex}`}>
              <span className={`palette__feedback${isCopied ? " is-shown" : ""}`} aria-hidden>
                <CheckIcon size={11} />
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** Theme swatch pairs from the admin dashboard's theme picker. */
export function ThemesBody() {
  return (
    <ul className="themes">
      {uiThemes.map((t) => (
        <li className="themes__item" key={t.name}>
          <span className="themes__chip" style={{ background: t.bg }} aria-hidden>
            <span style={{ background: t.accent }} />
          </span>
          <span className="themes__name">{t.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function WashBody({ variant }) {
  return (
    <div className="wash">
      <GradientWash variant={variant} />
    </div>
  );
}

export function ChartBody({ active }) {
  const total = useCountUp("152.500", active, 1200);
  return (
    <div className="chartCard">
      <div className="chartCard__head">
        <span className="chartCard__value" aria-label="152.500 KD">
          <span aria-hidden>{total} KD</span>
        </span>
        <span className="chartCard__delta">+18% this month</span>
      </div>
      <MiniChart className="chartCard__svg" />
    </div>
  );
}

export function CtaBody({ dark }) {
  return (
    <div className="ctaCard">
      <button type="button" className={`plumbBtn${dark ? " plumbBtn--onDark" : ""}`}>
        View the build
        <BoltIcon />
      </button>
    </div>
  );
}

export function LockupBody() {
  return (
    <div className="centreCard">
      <Lockup label="store" size={36} />
    </div>
  );
}

/**
 * Technologies, as a spec sheet rather than a cloud of chips.
 *
 * The chips version huddled everything at the top of the tile and left the
 * bottom two thirds empty — on six cards. A numbered list with hairline rules
 * fills whatever height the tile has, reads as an engineer's document instead
 * of tag soup, and gives every entry something to be hovered.
 */
export function StackBody({ title, groups = [] }) {
  const items = groups.flatMap((g) => g.items);
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="stack">
      <div className="stack__head">
        {title && <h3 className="stack__title">{title}</h3>}
        <span className="stack__count" aria-hidden>
          {pad(items.length)}
        </span>
      </div>

      <ul className="stack__list">
        {items.map((item, i) => (
          <li className="stack__row" key={item} style={{ "--i": i }}>
            {/* Decorative: a screen reader should hear the name, not "zero
                four" before it. */}
            <span className="stack__index" aria-hidden>
              {pad(i + 1)}
            </span>
            <span className="stack__name">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A single figure that ticks up to its value once the card is revealed. */
function Metric({ value, label, active, index }) {
  const shown = useCountUp(value, active);
  return (
    <li style={{ "--i": index }}>
      {/* aria-label carries the settled figure so assistive tech never reads a
          mid-animation number. */}
      <span className="metrics__value" aria-label={`${value} ${label}`}>
        <span aria-hidden>{shown}</span>
      </span>
      <span className="metrics__label" aria-hidden>
        {label}
      </span>
      {/* Wipes across as the figure counts, so the number and the rule settle
          at the same moment. */}
      <span className="metrics__rail" aria-hidden />
    </li>
  );
}

/** One or two headline figures. */
export function MetricsBody({ metrics = [], active }) {
  return (
    <ul className="metrics">
      {metrics.map((m, i) => (
        <Metric key={m.label} value={m.value} label={m.label} active={active} index={i} />
      ))}
    </ul>
  );
}

/** Syntax-tinted code sample. Purely presentational, hence aria-hidden. */
export function CodeBody({ lines = [] }) {
  return (
    <pre className="code" aria-hidden>
      <code>
        {lines.map((l, i) => (
          <span className={`code__line${l.c ? ` code__line--${l.c}` : ""}`} key={i}>
            {l.t || " "}
          </span>
        ))}
      </code>
    </pre>
  );
}

/** REST endpoint list. */
export function EndpointsBody() {
  return (
    <ul className="endpoints">
      {endpoints.map((e) => (
        <li className="endpoints__row" key={e.path}>
          <span className={`endpoints__method endpoints__method--${e.method.toLowerCase()}`}>
            {e.method}
          </span>
          <code className="endpoints__path">{e.path}</code>
          <span className="endpoints__note">{e.note}</span>
        </li>
      ))}
    </ul>
  );
}

export function StickersBody() {
  return (
    <div className="stickers">
      <span className="sticker sticker--pill sticker--plumb">React</span>
      <GradientSticker label="async" from="#f7c9e0" to="#9fd4f5" size={82} rotate={-8} />
      <span className="sticker sticker--pill sticker--json">{"{ JSON }"}</span>
      <span className="sticker sticker--pill sticker--nocode">Node</span>
      <span className="sticker sticker--pill sticker--ai">SQL</span>
      <span className="sticker sticker--blob">
        <BlobCharacter size={58} />
      </span>
    </div>
  );
}

/** Phone mock of a storefront. */
export function PhoneBody() {
  return (
    <div className="phone">
      <div className="phone__bar">
        <Lockup label="store" size={20} />
        <span className="phone__menu" aria-hidden>
          <span />
          <span />
        </span>
      </div>

      <div className="phone__screen">
        <h4 className="phone__headline">
          Everything
          <br />
          in one cart.
        </h4>
        <p className="phone__sub">Ten storefronts, one checkout and one API behind them.</p>
        <button type="button" className="plumbBtn plumbBtn--sm">
          Shop now
          <BoltIcon />
        </button>
        <p className="phone__fine">Free delivery over 20 KD</p>
      </div>
    </div>
  );
}

/** Orders table from the admin dashboard. */
export function TableBody() {
  return (
    <div className="notion">
      <div className="notion__head">
        <span className="notion__title">
          <span className="notion__emoji" aria-hidden>
            🧾
          </span>
          Orders
        </span>
      </div>

      <div className="notion__toolbar">
        <span className="notion__chip notion__chip--active">
          <GridIcon /> Table
        </span>
        <span className="notion__chip">
          <FilterIcon /> Filter
        </span>
        <span className="notion__chip notion__chip--ghost">
          <ChevronDown />
        </span>
      </div>

      <ul className="notion__rows" aria-label="Recent orders">
        {orderRows.map((r) => (
          <li className="notion__row" key={r.customer}>
            <span className="notion__doc" aria-hidden />
            <span className="notion__rowTitle">{r.customer}</span>
            <span className={`notion__status notion__status--${r.status.toLowerCase()}`}>
              {r.status}
            </span>
            <span className="notion__total">{r.total}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TemplatesBody() {
  return (
    <ul className="templates">
      {marketplaceCards.map((t) => (
        <li className={`templates__card templates__card--${t.tone}`} key={t.title}>
          <span className="templates__dot" aria-hidden />
          <span className="templates__title">{t.title}</span>
        </li>
      ))}
    </ul>
  );
}
