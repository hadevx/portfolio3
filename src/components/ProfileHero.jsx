import Avatar from "./art/Avatar";
import { PinIcon } from "./art/Icons";

export default function ProfileHero({ profile }) {
  return (
    <section className="shell profile" aria-labelledby="profile-name">
      <div className="profile__avatar">
        <Avatar size={76} />
      </div>

      <div>
        <h1 className="profile__name" id="profile-name">
          {profile.name}
        </h1>

        <p className="profile__lines">
          {profile.lines.map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </p>

        <p className="profile__location">
          <PinIcon />
          {profile.location}
        </p>
      </div>
    </section>
  );
}
