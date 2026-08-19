import Monogram from "./art/Monogram";
import { CheckIcon, CopyIcon } from "./art/Icons";

/**
 * Sticky header: wordmark on the left, contact on the right.
 *
 * The address is both a mailto target and a copy button — on desktop people
 * usually want the address on their clipboard, not a mail client launching.
 * It reports success and failure, since a silent no-op is worse than an error.
 */
export default function Header({ email, copied, failed, onCopy, scrolled }) {
  const isCopied = copied === email;
  const isFailed = failed === email;

  const label = isCopied
    ? "Copied"
    : isFailed
      ? "Press Ctrl+C"
      : email;

  return (
    <header className={`header${scrolled ? " header--scrolled" : ""}`}>
      <div className="shell header__inner">
        <a className="header__mark" href="#top" aria-label="Hussain — home">
          <Monogram height={20} />
        </a>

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
    </header>
  );
}
