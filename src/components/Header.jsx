import Monogram from "./art/Monogram";
import ScrollProgress from "./ScrollProgress";
import ThemeToggle from "./ThemeToggle";
import { CheckIcon, CopyIcon, SearchIcon } from "./art/Icons";

/**
 * Sticky header: wordmark, then the page's controls.
 *
 * The address is both a mailto target and a copy button — on desktop people
 * usually want the address on their clipboard, not a mail client launching.
 * It reports success and failure, since a silent no-op is worse than an error.
 *
 * The palette trigger exists because a keyboard shortcut nobody is told about
 * is a shortcut nobody uses. It shows its own binding, and collapses to the
 * magnifier alone once there isn't room for the label.
 */
export default function Header({
  email,
  copied,
  failed,
  onCopy,
  scrolled,
  themePref,
  onTheme,
  onOpenPalette,
  shortcut,
}) {
  const isCopied = copied === email;
  const isFailed = failed === email;

  const label = isCopied ? "Copied" : isFailed ? "Press Ctrl+C" : email;

  return (
    <header className={`header${scrolled ? " header--scrolled" : ""}`}>
      <div className="shell header__inner">
        <a className="header__mark" href="#top" aria-label="Hussain — home">
          <Monogram height={20} />
        </a>

        <div className="header__tools">
          <button
            type="button"
            className="header__search"
            onClick={onOpenPalette}
            aria-label="Search this site and run commands">
            <SearchIcon size={13} />
            <span className="header__searchLabel">Search</span>
            <kbd className="header__kbd" aria-hidden>
              {shortcut}
            </kbd>
          </button>

          <ThemeToggle value={themePref} onChange={onTheme} />

          <span className="header__divider" aria-hidden />

          <button
            type="button"
            className={[
              "header__contact",
              isCopied && "header__contact--copied",
              isFailed && "header__contact--failed",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => onCopy(email)}
            aria-label={
              isCopied
                ? "Email address copied"
                : isFailed
                  ? "Could not copy automatically — select the address and copy manually"
                  : `Copy email address ${email}`
            }>
            <span className="header__contact-label">{label}</span>
            <span className="header__contact-icon" aria-hidden>
              {isCopied ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
            </span>
          </button>
        </div>
      </div>

      <ScrollProgress />
    </header>
  );
}
