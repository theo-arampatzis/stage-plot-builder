import { useId } from "react";
import { Shade } from "./Shade";

/** Guiro with its two scrapers, larger than it is. */
export default function GuiroArt() {
  const id = useId();
  const body = "M-20.4 -5.4Q-22.4 0 -20.4 5.4Q-8 9.6 4 8.6Q21.4 7.4 21.4 0Q21.4 -7.4 4 -8.6Q-8 -9.6 -20.4 -5.4Z";
  const half = (x: number) => 7.9 - Math.max(0, x - 2) ** 2 * 0.012 - Math.max(0, -x - 6) * 0.14;

  return (
    <g transform="rotate(28) scale(1.1 0.84)">
      <defs><Shade id={`${id}body`} colors={["#c08334", "#e0a85a", "#c98d3f", "#8a5a1e"]} down /></defs>
      <path d={body} transform="translate(2.4 1.8)" fill="#0b1220" opacity={0.27} />
      <path d={body} fill={`url(#${id}body)`} stroke="#7a4e18" strokeWidth={0.45} />
      <ellipse cx={-20.6} rx={1.1} ry={5.3} fill="#6b4312" opacity={0.6} />
      {Array.from({ length: 23 }, (_, i) => {
        const x = -15.6 + i * 1.22;
        const y = half(x);
        return (
          <g key={i} fill="none" strokeLinecap="round">
            <path d={`M${x} ${-y}Q${x + 1.3} ${-y * 0.2} ${x} ${y * 0.62}`} stroke="#8a5a1e" strokeWidth={0.55} />
            <path d={`M${x + 0.45} ${-y}Q${x + 1.75} ${-y * 0.2} ${x + 0.45} ${y * 0.62}`} stroke="#f0c582" strokeWidth={0.35} />
          </g>
        );
      })}
      <path d="M14 -4.4Q18.4 -3.4 19.4 -0.6" fill="none" stroke="#ffe6ba" strokeWidth={0.9} strokeLinecap="round" opacity={0.7} />
      {[[12.6, "#17191d", "#6b7480"], [15.6, "#d9b877", "#fbe8bd"]].map(([y, color, shine]) => (
        <g key={y} strokeLinecap="round">
          <path d={`M-14.4 ${Number(y) + 1.2}H12.6`} stroke="#0b1220" strokeWidth={1.4} opacity={0.22} />
          <path d={`M-15 ${y}H12`} stroke={String(color)} strokeWidth={1.7} />
          <path d={`M-14.6 ${Number(y) - 0.35}H11.6`} stroke={String(shine)} strokeWidth={0.4} />
        </g>
      ))}
    </g>
  );
}
