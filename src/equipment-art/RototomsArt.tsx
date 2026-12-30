import { useId } from "react";
import { StandLegs } from "./DrumParts";
import { Shade } from "./Shade";

function Rototom({ id, x, y, r }: { id: string; x: number; y: number; r: number }) {
  const spokes = Array.from({ length: 6 }, (_, i) => i * 60 + 12);

  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={1.4} cy={7} r={r} fill="none" stroke="#0b1220" strokeWidth={2} opacity={0.2} />
      <circle cy={4.6} r={r - 0.6} fill="none" stroke="#6b7480" strokeWidth={1.7} />
      <circle cy={4.6} r={r - 0.6} fill="none" stroke="#d3d8de" strokeWidth={1} />
      <circle r={r} fill="#eaf1f5" opacity={0.55} />
      {spokes.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`} strokeLinecap="round">
          <path d={`M1 0H${r - 1}`} stroke="#7b8593" strokeWidth={1.9} />
          <path d={`M1 0H${r - 1}`} stroke="#e2e6ea" strokeWidth={1.1} />
          <path d={`M${r} 0h1.6`} stroke="#4b5563" strokeWidth={1.8} />
          <path d={`M${r} 0h1.4`} stroke="#f8fafc" strokeWidth={0.9} />
        </g>
      ))}
      <circle r={r} fill="none" stroke="#59626f" strokeWidth={2.4} />
      <circle r={r} fill="none" stroke={`url(#${id}chrome)`} strokeWidth={1.7} />
      <circle r={r - 1.8} fill="none" stroke="#ffffff" strokeWidth={0.4} />
      <path d={`M${-r * 0.62} ${-r * 0.3}A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.05} ${-r * 0.68}`} fill="none" stroke="#ffffff" strokeWidth={1.4} strokeLinecap="round" opacity={0.8} />
      <circle r={r * 0.19} fill="#c9cfd6" stroke="#6b7480" strokeWidth={0.4} />
      <circle r={r * 0.09} fill="#2a2f36" />
    </g>
  );
}

/** Three rototoms on a stand. The player is at the top. */
export default function RototomsArt() {
  const id = useId();

  return (
    <g>
      <defs><Shade id={`${id}chrome`} colors={["#9aa3b0", "#ffffff", "#b4bcc6", "#f8fafc", "#8b95a3"]} /></defs>
      <StandLegs x={-3} y={3} r={29} turn={180} stand={{ edge: "#5d6673", shine: "#f1f4f7" }} />
      <rect x={-36} y={2} width={72} height={4.6} rx={0.8} fill="#0b1220" opacity={0.2} />
      <rect x={-38} y={-1.6} width={74} height={4.4} rx={0.6} fill="#c3cad3" stroke="#6b7480" strokeWidth={0.5} />
      <path d="M-38 0H36" stroke="#f8fafc" strokeWidth={0.9} />
      <path d="M-37 1L-44 -1.4" stroke="#2f2926" strokeWidth={2.4} strokeLinecap="round" />
      <Rototom id={id} x={-28} y={-1} r={9.6} />
      <Rototom id={id} x={-4} y={-1} r={12} />
      <Rototom id={id} x={25} y={-1} r={15} />
    </g>
  );
}
