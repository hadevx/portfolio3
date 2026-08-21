import { useEffect, useState } from "react";

/**
 * The current time in a named timezone, shown on a 12-hour clock, plus a rough
 * read on whether that is a sensible hour to expect a reply.
 *
 * `Intl.DateTimeFormat` does the timezone work — the alternative is a UTC
 * offset hard-coded somewhere, which is correct until the first daylight-saving
 * change and quietly wrong afterwards.
 *
 * The tick is scheduled to the *next minute boundary* rather than every 60000ms
 * from mount. A fixed interval drifts, and worse, a laptop waking from sleep
 * fires it immediately and then stays offset from the real minute for the rest
 * of the session — so the clock visibly changes at odd moments.
 */
export default function useClock(timeZone, { awake = [8, 23] } = {}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer = 0;

    const schedule = () => {
      const date = new Date();
      setNow(date);
      const msToNextMinute = 60000 - (date.getSeconds() * 1000 + date.getMilliseconds());
      timer = setTimeout(schedule, msToNextMinute + 20);
    };

    schedule();
    return () => clearTimeout(timer);
  }, []);

  let time = "";
  let hour = now.getHours();

  try {
    /*
     * Two formatters, deliberately.
     *
     * The display is a 12-hour clock. The awake window below is not — it needs
     * a real 0–23 hour, and 12-hour parts cannot supply one without unpicking
     * the day period first (12 AM is hour 0, 12 PM is hour 12, and getting that
     * backwards silently inverts the whole check). Asking for the two
     * separately costs a few microseconds once a minute and cannot be wrong.
     */
    const shown = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric", // no leading zero: "2:56 pm", not "02:56 pm"
      minute: "2-digit",
      hour12: true,
    }).formatToParts(now);

    const part = (parts, type) => parts.find((p) => p.type === type)?.value ?? "";

    // Lower-cased rather than the locale's "PM": this sits mid-sentence in a
    // line of small grey type, and two capitals in the middle of it shout.
    time = `${part(shown, "hour")}:${part(shown, "minute")} ${part(shown, "dayPeriod").toLowerCase()}`;

    const h23 = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      hourCycle: "h23",
    }).formatToParts(now);

    hour = Number(part(h23, "hour"));
  } catch {
    // An unknown timezone throws rather than falling back, so do it here — and
    // the fallback has to be 12-hour too, or the one machine that hits it shows
    // a different clock from everyone else.
    const h = now.getHours();
    time = `${h % 12 || 12}:${String(now.getMinutes()).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
    hour = h;
  }

  const [from, to] = awake;
  return { time, awake: hour >= from && hour < to };
}
