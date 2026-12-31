import { useId } from "react";
import { RoundShade, Shade } from "./Shade";
import { Knobs, Wood } from "./SynthParts";
import { grid } from "./synthPaths";

const loop = "M23 0H37Q45 0 45 5.4T37 9.6C32 9.6 31 7 26 7H23";

/** Theremin on a stand. The player stands at the top, with the rod at the right hand and the loop at the left. */
export default function ThereminArt() {
  const id = useId();

  return (
    <g>
      <Shade id={`${id}wood`} down colors={["#b5502d", "#c9643b", "#a94727"]} />
      <Shade id={`${id}front`} down colors={["#8f3a1f", "#7a2f18"]} />
      <Shade id={`${id}tube`} colors={["#59626f", "#f8fafc", "#6b7482"]} />
      <Shade id={`${id}pole`} colors={["#15181c", "#6b7482", "#15181c"]} />
      <RoundShade id={`${id}base`} colors={["#7b8593", "#343a43", "#15181c"]} />

      <circle cx={2} cy={31} r={13} fill="#0b1220" opacity={0.25} />
      <circle cy={28} r={13} fill={`url(#${id}base)`} />
      <circle cy={28} r={10.8} fill="none" stroke="#9aa3b0" strokeWidth={0.4} opacity={0.7} />
      <rect x={-1.6} y={8} width={3.2} height={21} rx={1.5} fill={`url(#${id}pole)`} />
      <circle cy={28} r={2.8} fill="#1a1d22" stroke="#8b95a3" strokeWidth={0.5} />

      <g fill="none" strokeLinecap="round">
        <path d={loop} transform="translate(2 3)" stroke="#0b1220" strokeWidth={2} opacity={0.2} />
        <path d={loop} stroke="#454d59" strokeWidth={2} />
        <path d={loop} stroke="#c3cad4" strokeWidth={1.3} />
        <path d={loop} transform="translate(-0.15 -0.3)" stroke="#fff" strokeWidth={0.45} />
      </g>

      <rect x={-22} y={-6} width={48} height={21} rx={1} fill="#0b1220" opacity={0.25} />
      <path d="M-24 8H24V12.4Q24 13 23.4 13H-23.4Q-24 13-24 12.4Z" fill={`url(#${id}front)`} />
      <Wood x={-24} y={-4.6} width={48} height={12.8} id={`${id}wood`} line="#6f2912" />
      <path d="M-24-4.4L-22.6-9.4H22.6L24-4.4Z" fill={`url(#${id}front)`} stroke="#6f2912" strokeWidth={0.25} />
      <path d="M-12.4-4.6L-11.8-9.2H11.8L12.4-4.6Z" fill="#17181c" stroke="#000" strokeWidth={0.2} />
      <Knobs at={grid([-9.6, -4.8, 0, 4.8], [-6.9])} r={1.5} cap="#dfe3e8" />
      <circle cx={8} cy={-6.9} r={0.8} fill="#d5d8dd" />
      <circle cx={8} cy={-6.9} r={0.4} fill="#07080a" />
      <rect x={9.7} y={-7.8} width={1.4} height={1.8} fill="#000" stroke="#4b515b" strokeWidth={0.2} />
      {[0, 7].map((y) => (
        <rect key={y} x={23} y={y - 1.3} width={2.6} height={2.6} rx={0.5} fill="#aeb6c1" stroke="#4b5563" strokeWidth={0.3} />
      ))}

      <rect x={-23} y={-39} width={2} height={39} rx={1} fill="#0b1220" opacity={0.16} />
      <rect x={-26.2} y={-43} width={1.8} height={43} rx={0.9} fill={`url(#${id}tube)`} stroke="#454d59" strokeWidth={0.25} />
      <circle cx={-25.3} cy={-43} r={1.15} fill="#e8ebef" stroke="#454d59" strokeWidth={0.3} />
      <rect x={-27} y={-2} width={3.4} height={3.4} rx={0.6} fill="#c9a24b" stroke="#6d5315" strokeWidth={0.3} />
    </g>
  );
}
