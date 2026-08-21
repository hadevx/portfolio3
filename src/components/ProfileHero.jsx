import { useRef } from "react";

import Avatar from "./art/Avatar";
import useClock from "../hooks/useClock";
import useScramble from "../hooks/useScramble";
import { PinIcon } from "./art/Icons";

export default function ProfileHero({ profile }) {
  const scrambleRef = useRef(null);
  useScramble(scrambleRef, profile.lines);

  const { time, awake } = useClock(profile.timezone);

  return (
    <section className="shell profile" aria-labelledby="profile-name">
      <div className="profile__avatar">
        <Avatar size={76} />
        <span
          className={`profile__pulse${awake ? " profile__pulse--on" : ""}`}
          aria-hidden
        />
      </div>

      <div className="profile__copy">
        <h1 className="profile__name" id="profile-name">
          {profile.name}
        </h1>

        {/*
          The visible line is animated by writing textContent straight to this
          node (see useScramble) — React never re-renders it, and a screen
          reader would otherwise be read a stream of half-decoded noise. So it
          is hidden from the accessibility tree and the full set of lines is
          exposed once, statically, beside it.
        */}
        <p className="profile__lines">
          <span className="profile__scramble" ref={scrambleRef} aria-hidden>
            {profile.lines[0]}
          </span>
          <span className="sr-only">{profile.lines.join(" ")}</span>
        </p>

        <p className="profile__meta">
          <span className="profile__location">
            <PinIcon />
            {profile.location}
          </span>

          <span className="profile__sep" aria-hidden>
            ·
          </span>

          {/* aria-live is deliberately absent: the minute ticking over is not
              worth interrupting anyone for. */}
          <span className="profile__clock">
            <span
              className={`profile__dot${awake ? " profile__dot--on" : ""}`}
              aria-hidden
            />
            {time} local {awake ? "· likely around" : "· probably asleep"}
          </span>
        </p>
      </div>
    </section>
  );
}
