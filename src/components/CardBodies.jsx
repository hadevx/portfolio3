import Monogram from "./art/Monogram";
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

/** Manila-folder card: a tab notch on top, pills stacked in the corner. */
export function FolderBody({ pills = [], tabColor }) {
  return (
    <>
      <span className="folder__tab" style={{ background: tabColor }} aria-hidden />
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

export function RoleBody({ title, caption }) {
  return (
    <div className="role">
      <h3 className="card__title role__title">{title}</h3>
      <div className="role__foot">
        <span className="card__caption role__caption">{caption}</span>
        <Mark size={24} bg="#191932" fg="#e9f58c" />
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
        <Monogram height={56} />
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
      <DegreeSeal size={124} />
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

/** Grouped technology chips. */
export function StackBody({ title, groups = [] }) {
  return (
    <div className="stack">
      {title && <h3 className="stack__title">{title}</h3>}
      {groups.map((g, i) => (
        <ul className="stack__chips" key={i}>
          {g.items.map((item) => (
            <li className="stack__chip" key={item}>
              {item}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** A single figure that ticks up to its value once the card is revealed. */
function Metric({ value, label, active }) {
  const shown = useCountUp(value, active);
  return (
    <li>
      {/* aria-label carries the settled figure so assistive tech never reads a
          mid-animation number. */}
      <span className="metrics__value" aria-label={`${value} ${label}`}>
        <span aria-hidden>{shown}</span>
      </span>
      <span className="metrics__label" aria-hidden>
        {label}
      </span>
    </li>
  );
}

/** One or two headline figures. */
export function MetricsBody({ metrics = [], active }) {
  return (
    <ul className="metrics">
      {metrics.map((m) => (
        <Metric key={m.label} value={m.value} label={m.label} active={active} />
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
