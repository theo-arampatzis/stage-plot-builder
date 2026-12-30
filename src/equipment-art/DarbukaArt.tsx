import { useId } from "react";
import { RoundShade, Shade } from "./Shade";

// Half of the width at each height, from the collar down to the foot.
const outline = [
  [-14.4, 15], [-10.4, 13.4], [-7.9, 11.6], [-4.1, 9.1], [-1, 7.2], [2.2, 6.3], [5.3, 6.1], [11.6, 6.8], [17.6, 7.7], [24, 9.2], [27, 10.2],
];

function getHalfWidth(height: number) {
  const next = Math.max(1, outline.findIndex(([y]) => y >= height));
  const [[y1, w1], [y2, w2]] = [outline[next - 1], outline[next]];
  return w1 + ((height - y1) / (y2 - y1)) * (w2 - w1);
}

/** A point on the round shell. The angle is 0 at the front, and 90 at the right edge. */
function getPoint(height: number, angle: number) {
  const turn = (Math.max(-90, Math.min(90, angle)) * Math.PI) / 180;
  const width = getHalfWidth(height);
  return `${(Math.sin(turn) * width).toFixed(2)} ${(height + Math.cos(turn) * width * 0.3).toFixed(2)}`;
}

const range = (from: number, to: number, count: number) => Array.from({ length: count }, (_, i) => from + ((to - from) * i) / (count - 1));

const getBand = (top: number, bottom: number) =>
  `M${range(-90, 90, 19).map((angle) => getPoint(top, angle)).join("L")}L${range(90, -90, 19).map((angle) => getPoint(bottom, angle)).join("L")}Z`;

const shell = `M${outline.map(([y, width]) => `${-width} ${y}`).join("L")}L${range(-90, 90, 19).map((angle) => getPoint(27, angle)).join("L")}L${[...outline].reverse().map(([y, width]) => `${width} ${y}`).join("L")}Z`;

/** Rows of engraved triangles. The copper ones point up above the waist, and down below it. */
const rows = [
  { top: -8.7, bottom: -4.5, pointsUp: true },
  { top: -4.5, bottom: -0.8, pointsUp: true },
  { top: -0.8, bottom: 2.6, pointsUp: true },
  { top: 5.6, bottom: 12, pointsUp: false },
  { top: 12, bottom: 18.6, pointsUp: false },
  { top: 18.6, bottom: 25.2, pointsUp: false },
];
const step = 40;

/** Darbuka with an engraved shell, seen from above in front. The player is at the top. */
export default function DarbukaArt() {
  const id = useId();

  return (
    <g>
      <defs>
        {/* Dark at both sides, so the shell looks round. */}
        <linearGradient id={`${id}round`}>
          {[[0, 0.75], [0.3, 0.2], [0.46, 0], [0.7, 0.22], [1, 0.8]].map(([offset, opacity]) => (
            <stop key={offset} offset={offset} stopColor="#0d0705" stopOpacity={opacity} />
          ))}
        </linearGradient>
        <clipPath id={`${id}shell`}><path d={shell} /></clipPath>
        <Shade id={`${id}collar`} colors={["#24140f", "#6d483a", "#a0705a", "#5d3b2f", "#1f110c"]} />
        <RoundShade id={`${id}skin`} colors={["#ffffff", "#f4f7f8", "#d5dce1"]} />
      </defs>
      <path d={shell} transform="translate(2.2 2.6)" fill="#0b1220" opacity={0.28} />
      <path d={shell} fill="#1c1310" stroke="#120b08" strokeWidth={0.5} strokeLinejoin="round" />
      <g clipPath={`url(#${id}shell)`}>
      <path d={getBand(-9.8, -8.7)} fill="#c6c6ab" />
      {/* A wavy line on black. */}
      <g fill="none" stroke="#cfcfb4" strokeWidth={0.32} strokeLinecap="round">
        {range(-84, 84, 22).map((angle) => (
          <path key={angle} d={`M${getPoint(-10.2, angle - 5)}Q${getPoint(-12.6, angle - 1)} ${getPoint(-11.2, angle)}T${getPoint(-11.8, angle + 5)}`} />
        ))}
        <path d={`M${range(-90, 90, 19).map((angle) => getPoint(-12.2, angle)).join("L")}`} />
      </g>
      {rows.map(({ top, bottom, pointsUp }, row) => {
        const [tip, base] = pointsUp ? [top, bottom] : [bottom, top];
        const at = (part: number) => tip + (base - tip) * part;
        return (
          <g key={top} strokeLinejoin="round">
            <path d={getBand(top, bottom)} fill="#b0b397" />
            {range(-120, 120, 7).map((middle) => {
              const angle = middle + (row % 2 ? step / 2 : 0);
              if (Math.abs(angle) > 105) return null;
              return (
                <g key={angle} fill="none">
                  <path d={`M${getPoint(tip, angle)}L${getPoint(base, angle - step / 2)}L${getPoint(base, angle)}L${getPoint(base, angle + step / 2)}Z`} fill="#24140e" stroke="#d6d6bd" strokeWidth={0.32} />
                  <path d={`M${getPoint(at(0.42), angle)}L${getPoint(at(0.9), angle - step * 0.33)}L${getPoint(at(0.92), angle)}L${getPoint(at(0.9), angle + step * 0.33)}Z`} fill="#7d4528" />
                  {[-0.28, -0.15, 0, 0.15, 0.28].map((part) => (
                    <path key={part} d={`M${getPoint(at(0.88), angle)}L${getPoint(at(0.36 + Math.abs(part) * 1.1), angle + part * step)}`} stroke="#bd754c" strokeWidth={0.3} strokeLinecap="round" />
                  ))}
                </g>
              );
            })}
            {range(-100, 100, 6).map((middle) => {
              const angle = middle + (row % 2 ? step / 2 : 0);
              if (Math.abs(angle) > 75) return null;
              const [x, y] = getPoint(at(0.3), angle).split(" ");
              const size = Math.cos((angle * Math.PI) / 180);
              return (
                <g key={angle} fill="none" stroke="#4d5043">
                  <path d={`M${getPoint(at(0.08), angle - step * 0.36)}L${getPoint(at(0.8), angle)}L${getPoint(at(0.08), angle + step * 0.36)}`} strokeWidth={0.28} strokeDasharray="0.25 0.2" />
                  <ellipse cx={x} cy={y} rx={0.6 * size} ry={0.6} strokeWidth={0.3} />
                </g>
              );
            })}
          </g>
        );
      })}
      <path d={getBand(2.6, 5.6)} fill="#15100e" stroke="#cfcfb4" strokeWidth={0.4} />
      <path d={getBand(25.2, 27)} fill="#2a1a14" stroke="#cfcfb4" strokeWidth={0.3} />
      </g>
      <path d={shell} fill={`url(#${id}round)`} />

      {/* The thick collar around the skin. */}
      <g transform="translate(0 -1.6)">
      <path d="M-15 -14.4V-12.3A15 5 0 0 0 15 -12.3V-14.4Z" fill="#0d0907" />
      <path d="M-14 -19.6Q-16.4 -17.4 -15.5 -14.8Q-14.6 -13.6 -13.4 -12.4A15.4 5.6 0 0 0 13.4 -12.4Q14.6 -13.6 15.5 -14.8Q16.4 -17.4 14 -19.6A15 6.6 0 0 0 -14 -19.6Z" fill={`url(#${id}collar)`} stroke="#1c0f0a" strokeWidth={0.45} />
      <path d="M-14.4 -15.8A15.4 5.8 0 0 0 14.4 -15.8" transform="translate(0 1.6)" fill="none" stroke="#d3a08a" strokeWidth={0.8} strokeLinecap="round" opacity={0.4} />
      {range(-80, 80, 40).map((angle, i) => {
        const turn = (angle * Math.PI) / 180;
        return <circle key={angle} cx={Math.sin(turn) * (14 + (i % 3) * 0.6)} cy={-17.6 + Math.cos(turn) * (6 + (i % 4) * 0.7)} r={0.22} fill="#d3a08a" opacity={0.55} />;
      })}
      <ellipse cy={-18.3} rx={12.4} ry={5} fill="#120b08" />
      <ellipse cy={-18.4} rx={11.9} ry={4.6} fill={`url(#${id}skin)`} />
      {[-66, -23, 23, 66].map((angle) => {
        const turn = (angle * Math.PI) / 180;
        return <ellipse key={angle} cx={Math.sin(turn) * 13.8} cy={-17.8 + Math.cos(turn) * 6.1} rx={0.85} ry={0.55} fill="#eef1f3" stroke="#2b1a14" strokeWidth={0.25} />;
      })}
      </g>
    </g>
  );
}
