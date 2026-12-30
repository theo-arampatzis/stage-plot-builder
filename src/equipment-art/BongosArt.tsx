import { useId } from "react";
import { RoundShade, Shade } from "./Shade";

function Bongo({ id, x, y, r }: { id: string; x: number; y: number; r: number }) {
  const foot = r * 0.8;
  const height = 17;

  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-r + 2} 4H${r + 3}L${foot + 3.4} ${height + 2}A${foot} ${foot} 0 0 1 ${-foot + 2} ${height + 2}Z`} fill="#0b1220" opacity={0.28} />
      <path d={`M${-r} 0L${-foot} ${height}A${foot} ${foot} 0 0 0 ${foot} ${height}L${r} 0Z`} fill={`url(#${id}wood)`} />
      {[-0.7, -0.4, -0.1, 0.2, 0.5, 0.78].map((part) => (
        <path key={part} d={`M${part * r} ${Math.sqrt(1 - part * part) * r}L${part * foot} ${height + Math.sqrt(1 - part * part) * foot}`} stroke="#b98d4f" strokeWidth={0.3} />
      ))}
      <path d={`M${-foot - 0.2} ${height - 1.4}A${foot + 0.2} ${foot} 0 0 0 ${foot + 0.2} ${height - 1.4}`} fill="none" stroke="#17191d" strokeWidth={2.8} />
      {[-0.93, -0.3, 0.42, 0.96].map((part) => {
        const drop = Math.sqrt(1 - part * part);
        const [topX, topY, endX, endY] = [part * (r + 1), drop * (r + 1), part * (foot + 0.8), height + drop * foot];
        return (
          <g key={part} strokeLinecap="round" fill="none">
            <path d={`M${topX} ${topY}Q${topX * 1.06} ${(topY + endY) / 2} ${endX} ${endY - 1}`} stroke="#4b5563" strokeWidth={1.5} />
            <path d={`M${topX} ${topY}Q${topX * 1.06} ${(topY + endY) / 2} ${endX} ${endY - 1}`} stroke="#e8ebef" strokeWidth={0.8} />
            <path d={`M${topX - 1.5} ${topY - 0.9}L${topX} ${topY + 1.4}L${topX + 1.5} ${topY - 0.9}`} stroke="#17191d" strokeWidth={0.9} />
            <rect x={endX - 1.2} y={endY - 2} width={2.4} height={4.6} rx={0.8} fill="#17191d" />
          </g>
        );
      })}
      <circle r={r + 1} fill="#1b1d21" stroke="#050607" strokeWidth={0.3} />
      <circle r={r + 0.4} fill="none" stroke="#5b6470" strokeWidth={0.35} />
      <circle cy={-0.3} r={r - 1} fill={`url(#${id}skin)`} stroke="#a08a5e" strokeWidth={0.4} />
    </g>
  );
}

/** Pair of bongos. The player is at the top. */
export default function BongosArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <Shade id={`${id}wood`} colors={["#c99e60", "#f3d79f", "#f7e1b2", "#e3bd7d", "#b98a4c"]} />
        <RoundShade id={`${id}skin`} colors={["#fbf4df", "#efe3c4", "#d2bf95"]} />
        <Shade id={`${id}block`} colors={["#d08d52", "#a8642f"]} down />
      </defs>
      <rect x={-4} y={-4} width={11} height={10} rx={0.8} fill={`url(#${id}block)`} stroke="#6b3b17" strokeWidth={0.4} />
      <Bongo id={id} x={-14} y={-8} r={14} />
      <Bongo id={id} x={15} y={-8} r={11.5} />
    </g>
  );
}
