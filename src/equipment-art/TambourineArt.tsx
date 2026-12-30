import { useId } from "react";
import { getFramePaths } from "./framePaths";
import { Shade } from "./Shade";

const r = 17;
const depth = 6;

/** Tambourine without a skin, seen at an angle. */
export default function TambourineArt() {
  const id = useId();
  const { outside } = getFramePaths(r, depth);
  const { opening } = getFramePaths(r - 1, depth);
  const jingles = [22, 68, 112, 146, 180, 214, 248, 292, 338];

  return (
    <g transform="rotate(12) scale(0.92 1)">
      <defs>
        <Shade id={`${id}wood`} colors={["#c9a25f", "#efd49c", "#e0bd7d", "#c49a58"]} />
        <Shade id={`${id}inside`} colors={["#e6c68a", "#b98f4e"]} />
        <Shade id={`${id}jingle`} colors={["#6f675a", "#f4f1ea", "#a39b8d", "#5a5348"]} />
      </defs>
      <path d={outside + opening} transform="translate(1.4 2.6)" fillRule="evenodd" fill="#0b1220" opacity={0.26} />
      <path d={outside + opening} fillRule="evenodd" fill={`url(#${id}wood)`} />
      <circle cx={depth / 2} r={r - 0.9} fill={`url(#${id}inside)`} clipPath={`url(#${id}ring)`} />
      <clipPath id={`${id}ring`}><path d={`M-40 -40H40V40H-40Z${opening}`} clipRule="evenodd" /></clipPath>
      <path d={outside} fill="none" stroke="#8d6a30" strokeWidth={0.4} />
      <path d={opening} fill="none" stroke="#8d6a30" strokeWidth={0.3} />
      <circle cx={depth / 2} r={r - 0.4} fill="none" stroke="#f0d8a6" strokeWidth={1.1} />
      <circle cx={depth / 2} r={r} fill="none" stroke="#8d6a30" strokeWidth={0.35} />
      {jingles.map((angle) => {
        const side = Math.cos((angle * Math.PI) / 180);
        return (
          <g key={angle} transform={`translate(${side < 0 ? -depth * 0.1 : depth * 0.12} 0) rotate(${angle}) translate(${r - 0.4} 0)`}>
            <rect x={-1.5} y={-3.6} width={3} height={7.2} rx={1.5} fill="#6b4c1c" opacity={0.65} />
            <ellipse cx={-0.7} rx={1.3} ry={2.9} fill={`url(#${id}jingle)`} stroke="#3f3a31" strokeWidth={0.3} />
            <ellipse cx={0.8} rx={1.4} ry={2.9} fill={`url(#${id}jingle)`} stroke="#3f3a31" strokeWidth={0.3} />
            <circle cx={0.9} r={0.4} fill="#3f3a31" />
          </g>
        );
      })}
    </g>
  );
}
