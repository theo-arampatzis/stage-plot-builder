import { useId } from "react";
import { StandLegs } from "./DrumParts";
import { RoundShade, Shade } from "./Shade";

function Conga({ id, x, y, r }: { id: string; x: number; y: number; r: number }) {
  const foot = r * 0.7;
  const height = 31;

  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-r + 3} 4H${r + 4}L${foot + 4} ${height + 3}Q3 ${height + 8} ${-foot + 3} ${height + 3}Z`} fill="#0b1220" opacity={0.25} />
      <path
        d={`M${-r} 0C${-r - 2.6} 13 ${-foot - 2} 24 ${-foot} ${height}Q0 ${height + r * 0.45} ${foot} ${height}C${foot + 2} 24 ${r + 2.6} 13 ${r} 0Z`}
        fill={`url(#${id}wood)`}
        stroke="#1d0d08"
        strokeWidth={0.4}
      />
      {[-0.75, -0.5, -0.2, 0.15, 0.45, 0.72].map((part) => (
        <path key={part} d={`M${part * r} 10C${part * r * 1.14} 18 ${part * foot * 1.1} 25 ${part * foot} ${height + 2}`} fill="none" stroke="#8a5138" strokeWidth={0.3} opacity={0.55} />
      ))}
      <path d={`M${-foot - 0.5} ${height - 2}Q0 ${height - 2 + r * 0.45} ${foot + 0.5} ${height - 2}L${foot} ${height + 0.6}Q0 ${height + 0.8 + r * 0.45} ${-foot} ${height + 0.6}Z`} fill={`url(#${id}metal)`} stroke="#59626f" strokeWidth={0.3} />
      {[-0.86, -0.3, 0.3, 0.86].map((part) => {
        const edge = Math.sqrt(1 - part * part) * r;
        return (
          <g key={part} transform={`translate(${part * r} ${edge})`}>
            <ellipse cy={9.4} rx={2.2} ry={3.6} fill={`url(#${id}metal)`} stroke="#4b5563" strokeWidth={0.3} />
            <path d="M0 0V9" stroke="#59626f" strokeWidth={1.3} strokeLinecap="round" />
            <path d="M0 0V9" stroke="#f1f4f7" strokeWidth={0.7} strokeLinecap="round" />
            <rect x={-0.9} y={8.6} width={1.8} height={2.8} rx={0.6} fill="#1b1e23" />
          </g>
        );
      })}
      <circle r={r + 1.1} fill={`url(#${id}metal)`} stroke="#4b5563" strokeWidth={0.4} />
      <circle r={r - 1.2} fill={`url(#${id}skin)`} stroke="#8c7146" strokeWidth={0.5} />
      <circle cx={1} cy={-1.6} r={r * 0.5} fill="#a98556" opacity={0.14} />
    </g>
  );
}

/** Pair of congas on a stand. The player is at the top. */
export default function CongasArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <Shade id={`${id}wood`} colors={["#24110a", "#5a2f1f", "#7d4a34", "#4a2518", "#1f0e08"]} />
        <Shade id={`${id}metal`} colors={["#7b8593", "#f8fafc", "#9aa3b0", "#eef1f4", "#6d7785"]} />
        <RoundShade id={`${id}skin`} colors={["#f3e6c6", "#e2cd9e", "#bfa06a"]} />
      </defs>
      <StandLegs x={0} y={6} r={19} turn={180} stand={{ edge: "#5d6673", shine: "#f1f4f7" }} />
      <rect x={-7} y={-6} width={14} height={4.4} rx={1} fill="#1b1e23" stroke="#59626f" strokeWidth={0.4} />
      <Conga id={id} x={-19} y={-9} r={15} />
      <Conga id={id} x={19} y={-9} r={14.2} />
    </g>
  );
}
