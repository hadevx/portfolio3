/**
 * Profile portrait.
 *
 * A photograph from `public/`. The circular crop is handled by the parent
 * (`.profile__avatar`), so this only has to fill the box without distorting:
 * `object-fit: cover` crops the overflow rather than squashing it.
 */
export default function Avatar({ size = 76 }) {
  return (
    <img
      src="/download%20(31).jpeg"
      alt="Portrait of Hussain"
      width={size}
      height={size}
      decoding="async"
      style={{ width: size, height: size, objectFit: "cover", display: "block" }}
    />
  );
}
