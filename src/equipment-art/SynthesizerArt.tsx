import { useId } from "react";
import PianoKeys from "./PianoKeys";

/** 49-key synthesizer on a stand, about 84 cm wide. The player stands at the top. */
export default function SynthesizerArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}case`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f4858" />
          <stop offset="1" stopColor="#182935" />
        </linearGradient>
        <linearGradient id={`${id}wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b8743a" />
          <stop offset="1" stopColor="#6f3d18" />
        </linearGradient>
      </defs>

      {[-1, 1].map((side) => (
        <g key={side} strokeLinecap="round">
          <path d={`M${side * 28}-23V26`} stroke="#15181c" strokeWidth={3} />
          <path d={`M${side * 28 - 5} 26H${side * 28 + 5}M${side * 28 - 5}-23H${side * 28 + 5}`} stroke="#0b0d10" strokeWidth={2.6} />
        </g>
      ))}
      <rect x={-40} y={-17} width={85} height={40} rx={2} fill="#0b1220" opacity={0.25} />
      <rect x={-39} y={-20} width={78} height={40} fill={`url(#${id}case)`} />
      <path d="M-39 17H39V20H-39Z" fill="#0c161d" />
      {[-42, 38.4].map((x) => (
        <g key={x}>
          <rect x={x} y={-20.6} width={3.6} height={41.2} rx={1.2} fill={`url(#${id}wood)`} stroke="#4a260c" strokeWidth={0.3} />
          <path d={`M${x + 1.2}-18C${x + 2}-6 ${x + 0.8} 6 ${x + 1.6} 18`} fill="none" stroke="#4a260c" strokeWidth={0.3} opacity={0.7} />
        </g>
      ))}

      {/* Turned around: the player's left hand is at the right. */}
      <g transform="scale(-1 1)">
        <rect x={-29} y={-19.4} width={67} height={16.6} rx={0.6} fill="#0b0d10" />
        <PianoKeys left={-28.5} top={-19} width={66} height={15.4} count={29} firstNote={2} />
        {[-36, -32].map((x, i) => (
          <g key={x}>
            <rect x={x - 1.4} y={-15} width={2.8} height={9} rx={1.2} fill="#07080a" />
            <rect x={x - 0.9} y={-12 + i * 2} width={1.8} height={3} rx={0.6} fill="#f97316" />
          </g>
        ))}
  
        {[0, 1].flatMap((row) =>
          Array.from({ length: 9 }, (_, i) => (
            <g key={`${row},${i}`} transform={`translate(${-35 + i * 5.2} ${2.2 + row * 6.6}) rotate(${((i * 53 + row * 97) % 250) - 125})`}>
              <circle r={2.1} fill="#07080a" />
              <circle r={1.4} fill={i < 3 ? "#f97316" : i < 6 ? "#e2e8f0" : "#2dd4bf"} />
              <line y1={0} y2={-2} stroke="#07080a" strokeWidth={0.6} />
            </g>
          )),
        )}
        <path d="M-21.9-0.4V13.4M-6.3-0.4V13.4M11-0.4V13.4" stroke="#7da0b3" strokeWidth={0.3} opacity={0.7} />
        {[15, 19, 23, 27].map((x, i) => (
          <g key={x}>
            <rect x={x - 0.45} y={0} width={0.9} height={11} rx={0.4} fill="#07080a" />
            <rect x={x - 1.4} y={[2, 6, 4, 7][i]} width={2.8} height={2} rx={0.5} fill="#f1f5f9" />
          </g>
        ))}
        <rect x={30.4} y={0} width={6.6} height={5} rx={0.6} fill="#7f1d1d" stroke="#07080a" strokeWidth={0.5} />
        <path d="M31.6 3.6L32.8 1.6L34 3.4L35.6 1.4" fill="none" stroke="#fecaca" strokeWidth={0.5} />
        {[31.8, 35.4].map((x, i) => (
          <rect key={x} x={x - 1.2} y={7.6} width={2.4} height={2.4} rx={0.5} fill={i ? "#e2e8f0" : "#ef4444"} />
        ))}
      </g>
    </g>
  );
}
