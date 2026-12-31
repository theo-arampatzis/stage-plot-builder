import { useId } from "react";
import { Shade } from "./Shade";
import { Knobs, SynthBody, SynthKeys, Wood } from "./SynthParts";
import { grid, spread } from "./synthPaths";

/** 73-key electric piano on four legs, with its see-through cover, about 116 cm wide. */
export default function ElectricPianoArt() {
  const id = useId();

  return (
    <SynthBody width={116} depth={60}>
      <Shade id={`${id}wood`} down colors={["#8a5a35", "#a87245", "#8f5e38"]} />
      <Shade id={`${id}panel`} down colors={["#1b1c20", "#2c2e33", "#1a1b1f"]} />
      <Shade id={`${id}metal`} down colors={["#4a4d53", "#5d6067"]} />
      <linearGradient id={`${id}cover`} x2="1" y2="1">
        <stop offset="0" stopColor="#8b9099" stopOpacity={0.75} />
        <stop offset="0.35" stopColor="#3b3e45" stopOpacity={0.62} />
        <stop offset="1" stopColor="#1d1f24" stopOpacity={0.72} />
      </linearGradient>

      <g strokeLinecap="round">
        <path d="M-46-26L-51-34M46-26L51-34M-46 26L-51 34M46 26L51 34" stroke="#15181c" strokeWidth={2.8} />
        <path d="M-46-26L-51-34M46-26L51-34M-46 26L-51 34M46 26L51 34" stroke="#59626f" strokeWidth={0.7} />
        <path d="M-51-34l-0.5-0.8M51-34l0.5-0.8M-51 34l-0.5 0.8M51 34l0.5 0.8" stroke="#07080a" strokeWidth={3.6} />
      </g>

      <rect x={-58} y={-30} width={116} height={60} rx={0.8} fill={`url(#${id}wood)`} stroke="#4b2c14" strokeWidth={0.3} />
      <Wood x={-57.8} y={25.4} width={115.6} height={4.4} id={`${id}wood`} line="#5b371b" />

      <rect x={-55.6} y={-29} width={111.2} height={31} rx={1.6} fill="#1a1b1f" />
      <rect x={-52} y={-20.5} width={104} height={3} fill="#b9a274" />
      <path d={spread(-51, 51, 73).map((x, i) => `M${x.toFixed(2)}-24.5V${(-5.6 - i * 0.12).toFixed(2)}`).join("")} stroke="#c9ced6" strokeWidth={0.62} />
      <path d={spread(-51, 51, 73).map((x) => `M${(x - 0.35).toFixed(2)}-19h0.7`).join("")} stroke="#5d4c27" strokeWidth={0.7} />
      <path d="M-52-3.4H52" stroke="#7a808a" strokeWidth={0.9} strokeDasharray="1 0.42" />
      <rect x={-55.6} y={-29} width={111.2} height={31} rx={1.6} fill={`url(#${id}cover)`} stroke="#0c0d10" strokeWidth={0.4} />
      <path d="M-53.6-27.4H53.4" stroke="#dfe4ea" strokeWidth={0.5} opacity={0.65} strokeLinecap="round" />
      <path d="M-50-26L-34-26L-46-1H-54V-20Z" fill="#fff" opacity={0.12} />

      <rect x={-55.6} y={2} width={111.2} height={10} fill={`url(#${id}panel)`} />
      <path d="M-55.6 4H55.6M-55.6 6H55.6M-55.6 8H55.6M-55.6 10H55.6" stroke="#3b3e45" strokeWidth={0.15} />
      <path d="M-53 3.4H-14.6V10.6H-53ZM16 3.4H53V10.6H16Z" fill={`url(#${id}metal)`} />
      <path d="M-40.4 4V10M-27 4V10M-19.6 4V10M21.6 4V10M29.2 4V10M36.4 4V10M43.6 4V10" stroke="#c3c8d0" strokeWidth={0.2} />
      <Knobs at={[[-51, 7], ...grid(spread(-38.6, -29, 4), [7])]} r={1.2} cap="#e3e6ea" line="#fff" />
      <Knobs at={[[-47, 7.6], [-43, 7.6], [51.2, 7.4]]} r={0.95} cap="#e3e6ea" />
      <Knobs at={[[-23.4, 7], ...grid([25.8, 33, 40.2, 47.2], [7])]} r={1.35} cap="#f4f5f7" marks="#e3e6ea" line="#fff" />
      <g fill="#ff8a3a">
        {[...grid([-20.8], [5, 6.4]), ...grid([-17], [4.6, 6, 7.6, 9]), ...grid([18.4], [4.6, 6, 7.6, 9]), ...grid([22.8, 30.2, 37.4, 44.4], [4.8])].map(([x, y]) => (
          <circle key={`${x},${y}`} cx={x} cy={y} r={0.36} />
        ))}
      </g>

      <rect x={-55.6} y={12} width={111.2} height={13.2} fill="#0b0c0f" />
      <rect x={-55} y={13} width={3.6} height={11.6} rx={0.5} fill="#2a2c31" />
      <rect x={51.4} y={13} width={3.6} height={11.6} rx={0.5} fill="#2a2c31" />
      <SynthKeys left={-50.8} right={50.8} top={12.8} bottom={24.8} count={43} firstNote={2} />

      <path d="M-58.4 25V30.4H-52V28.6H-56.4V25ZM58.4 25V30.4H52V28.6H56.4V25ZM-58.4-25V-30.4H-52V-28.6H-56.4V-25ZM58.4-25V-30.4H52V-28.6H56.4V-25Z" fill="#15171a" />
    </SynthBody>
  );
}
