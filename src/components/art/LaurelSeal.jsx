/**
 * Laurel wreath around a star — the award seal.
 *
 * The leaves are computed, not drawn. Each one is placed on a circle by polar
 * angle, pointed outward from the centre and canted toward the top of the
 * wreath, then scaled along a sine so each branch is fullest at its middle and
 * tapers at both ends. Hand-authoring sixteen rotated leaves as path data would
 * be a wall of magic numbers nobody could adjust; here the wreath's density,
 * sweep, radius and rake are five constants at the top of the file.
 *
 * It also buys the animation: because the leaves are a list, each one has an
 * index, and the index becomes a CSS animation delay — so the wreath grows out
 * from its base instead of appearing all at once.
 */

const LEAVES = 8; // per branch
const RADIUS = 62;
const FROM = 12; // degrees from straight down, at the base of a branch
const TO = 150; // …and at its tip. 180 − TO is the opening at the top.
const RAKE = 34; // how far each leaf is canted from radial, toward the top

const SIZE = 200;
const C = SIZE / 2;

const rad = (deg) => (deg * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;

/** A leaf lying along +x from its own base at the origin. */
function leafPath(length, width) {
  const a = length * 0.34;
  const b = length * 0.72;
  return `M0 0C${a} ${-width} ${b} ${-width} ${length} 0C${b} ${width} ${a} ${width} 0 0Z`;
}

/** One branch. `side` is +1 for the right half, -1 for the mirrored left. */
function branch(side) {
  return Array.from({ length: LEAVES }, (_, i) => {
    const t = i / (LEAVES - 1);
    const phi = FROM + t * (TO - FROM);

    // Polar → cartesian, measured from straight down, so a branch starts at the
    // bottom of the wreath and sweeps up its side.
    const x = C + side * RADIUS * Math.sin(rad(phi));
    const y = C + RADIUS * Math.cos(rad(phi));

    // Point the leaf away from the centre, then rake it toward the top of the
    // wreath. Radial alone gives a sunburst; tangent alone — the first version
    // of this — gives a dashed ring. The angle between the two is what reads as
    // a laurel.
    const outward = deg(Math.atan2(y - C, x - C));
    const rot = outward - side * RAKE;

    // Fullest in the middle of the branch, tapering to either end.
    const scale = 0.62 + 0.38 * Math.sin(Math.PI * t);

    return { x, y, rot, length: 30 * scale, width: 9.5 * scale, i };
  });
}

/** The stem, sampled densely along the same arc so it hugs the leaf bases. */
function stem(side, samples = 26) {
  return Array.from({ length: samples }, (_, i) => {
    const phi = FROM + (i / (samples - 1)) * (TO - FROM);
    const x = C + side * RADIUS * Math.sin(rad(phi));
    const y = C + RADIUS * Math.cos(rad(phi));
    return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join("");
}

function starPath(cx, cy, outer, inner, points = 5) {
  const d = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI * i) / points - Math.PI / 2;
    d.push(`${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${d.join("L")}Z`;
}

export default function LaurelSeal({ size = 190 }) {
  return (
    <svg
      className="laurel"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      width={size}
      height={size}
      role="img"
      aria-label="Award seal">
      {[1, -1].map((side) => (
        <g key={side}>
          <path className="laurel__stem" d={stem(side)} />
          {branch(side).map((leaf) => (
            /*
             * The placement lives on a wrapper and the animation on the leaf
             * inside it. They cannot share an element: a CSS `transform`
             * replaces the SVG `transform` *attribute* outright rather than
             * composing with it, so animating the leaf directly would throw
             * away the angle that positions it.
             */
            <g
              key={leaf.i}
              transform={`translate(${leaf.x.toFixed(1)} ${leaf.y.toFixed(1)}) rotate(${leaf.rot.toFixed(1)})`}>
              <path
                className="laurel__leaf"
                d={leafPath(leaf.length, leaf.width)}
                style={{ "--i": leaf.i }}
              />
            </g>
          ))}
        </g>
      ))}

      <path className="laurel__star" d={starPath(C, C, 33, 13.5)} />
    </svg>
  );
}
