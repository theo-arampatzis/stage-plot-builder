import { useId } from "react";
import { getFramePaths } from "./framePaths";
import { RoundShade } from "./Shade";

const r = 21;
const depth = 11;
const paints = ["#2f62a3", "#d63a3a", "#2f8a4a", "#e0813a"];

/** Bendir with a painted frame, seen at an angle. */
export default function BendirArt() {
  const id = useId();
  const { outside } = getFramePaths(r, depth);

  return (
    <g transform="rotate(-14) scale(0.93 1)">
      <defs>
        <RoundShade id={`${id}skin`} colors={["#dcd3bd", "#c6bca3", "#a1967c"]} />
        <clipPath id={`${id}side`}><path d={outside} /></clipPath>
      </defs>
      <path d={outside} transform="translate(1.4 3)" fill="#0b1220" opacity={0.28} />
      <path d={outside} fill="#d9a650" stroke="#4a3517" strokeWidth={0.5} />
      <g clipPath={`url(#${id}side)`}>
        <g transform={`translate(${-depth / 2} 0)`}>
          {Array.from({ length: 17 }, (_, i) => (
            <g key={i} transform={`rotate(${100 + i * 10})`}>
              {[0, 1, 2].map((row) => (
                <g key={row} transform={`translate(${r - 2.3 - row * 3.9} 0)`} stroke="#3a2412" strokeWidth={0.22}>
                  <rect x={-1.7} y={-1.8} width={3.4} height={3.6} fill="#e6bd6b" />
                  <rect x={-1.7} y={-1.8} width={1.7} height={1.8} fill={paints[(i + row) % 4]} />
                  <rect y={0} width={1.7} height={1.8} fill={paints[(i + row + 1) % 4]} />
                  <ellipse rx={2.3} ry={0.6} transform={`rotate(${i % 2 ? 45 : -45})`} fill="#5a2a20" />
                </g>
              ))}
            </g>
          ))}
        </g>
      </g>
      <circle cx={depth / 2} r={r} fill="#2b2720" stroke="#171410" strokeWidth={0.4} />
      <circle cx={depth / 2 + 0.7} r={r - 1.2} fill={`url(#${id}skin)`} stroke="#7d735c" strokeWidth={0.4} />
      <g fill="none" stroke="#8d8268" strokeLinecap="round" opacity={0.22}>
        <path d="M-6 -8Q6 -14 18 -10M-7 3Q8 -4 22 2M-2 13Q9 8 18 11" strokeWidth={1.2} />
        <path d="M7 1.6L9.4 -0.8M4 6L5 5" stroke="#4a4234" strokeWidth={0.4} opacity={1} />
      </g>
    </g>
  );
}
