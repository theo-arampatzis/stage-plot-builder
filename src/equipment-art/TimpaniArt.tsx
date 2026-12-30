import { useId } from "react";
import { RoundShade, Shade } from "./Shade";

function Timpano({ id, x, y, r }: { id: string; x: number; y: number; r: number }) {
  const deep = 27;
  const legs = [28, 62, 118, 152].map((angle) => (angle * Math.PI) / 180);

  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={3} cy={deep + 8} rx={r + 2} ry={r * 0.82} fill="#0b1220" opacity={0.26} />
      {/* The pedal, on the side of the player. */}
      <path d={`M-4 ${-r - 9}Q0 ${-r - 11} 4 ${-r - 9}L3 ${-r + 3}H-3Z`} fill="#55585e" stroke="#26282c" strokeWidth={0.5} />
      <path d={`M-2.4 ${-r - 7}H2.4M-2.2 ${-r - 5}H2.2M-2 ${-r - 3}H2`} stroke="#9aa0a8" strokeWidth={0.5} />
      {[-1, 1].map((side) => (
        <g key={side}>
          <path d={`M${side * 8} ${deep + 8}L${side * (r - 5)} ${r + deep - 1}`} stroke="#3d1d13" strokeWidth={4} strokeLinecap="round" />
          <circle cx={side * (r - 5)} cy={r + deep + 0.6} r={3} fill="#2c2f34" stroke="#aeb6c1" strokeWidth={0.7} />
        </g>
      ))}
      <path d={`M${-r + 1} 2C${-r + 1} ${deep + 8} ${-r * 0.6} ${r + deep} 0 ${r + deep}S${r - 1} ${deep + 8} ${r - 1} 2Z`} fill={`url(#${id}copper)`} stroke="#5b2413" strokeWidth={0.4} />
      <path d={`M${-r * 0.52} ${r * 0.6}Q${-r * 0.5} ${r + deep * 0.5} ${-r * 0.16} ${r + deep - 3}`} fill="none" stroke="#ffe3d3" strokeWidth={2.4} strokeLinecap="round" opacity={0.75} />
      <path d={`M${r * 0.62} ${r * 0.6}Q${r * 0.6} ${r + deep * 0.4} ${r * 0.24} ${r + deep - 4}`} fill="none" stroke="#6b2a14" strokeWidth={1.6} strokeLinecap="round" opacity={0.6} />
      {legs.map((angle) => {
        const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
        const line = `M${cos * r} ${sin * r}Q${cos * (r + 1)} ${sin * r + deep * 0.7} ${cos * r * 0.62} ${sin * r * 0.9 + deep + 5}`;
        return (
          <g key={angle} fill="none" strokeLinecap="round">
            <path d={line} stroke="#2f140c" strokeWidth={3.6} />
            <path d={line} stroke="#6b3626" strokeWidth={2.4} />
            <path d={line} transform="translate(-0.6 0)" stroke="#a5684f" strokeWidth={0.6} />
          </g>
        );
      })}
      <path d={`M${-r - 0.6} 0A${r + 0.6} ${r + 0.6} 0 0 0 ${r + 0.6} 0V3.4A${r + 0.6} ${r + 0.6} 0 0 1 ${-r - 0.6} 3.4Z`} fill="#4a2217" stroke="#2f140c" strokeWidth={0.3} />
      <circle r={r + 0.8} fill="#6b3626" stroke="#2f140c" strokeWidth={0.5} />
      <circle r={r - 0.4} fill="none" stroke="#a5684f" strokeWidth={0.5} />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 45 + 28})`}>
          <rect x={r - 1.6} y={-1.6} width={3} height={3.2} rx={0.5} fill="#e2e5e9" stroke="#4b5563" strokeWidth={0.3} />
          <circle cx={r + 0.2} r={0.7} fill="#6b7480" />
        </g>
      ))}
      <circle r={r - 2} fill={`url(#${id}skin)`} stroke="#8b93a0" strokeWidth={0.4} />
      <circle r={r - 4.4} fill="none" stroke="#c7ccd2" strokeWidth={0.5} />
    </g>
  );
}

/** Pair of timpani. The player is at the top. */
export default function TimpaniArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <Shade id={`${id}copper`} colors={["#7a3018", "#e9a183", "#f9cdb6", "#d98a68", "#a14c2b", "#e2977a", "#6b2a14"]} />
        <RoundShade id={`${id}skin`} colors={["#ffffff", "#eceeef", "#cdd1d6"]} />
      </defs>
      <Timpano id={id} x={35} y={-11} r={31} />
      <Timpano id={id} x={-35} y={-11} r={34} />
    </g>
  );
}
