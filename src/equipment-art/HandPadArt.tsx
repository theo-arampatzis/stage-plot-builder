import { useId } from "react";
import { StandLegs } from "./DrumParts";

const pointAt = (degrees: number, r: number) => {
  const angle = (degrees * Math.PI) / 180;
  return `${(Math.cos(angle) * r).toFixed(2)} ${(Math.sin(angle) * r).toFixed(2)}`;
};

/** Electronic hand percussion on a stand. The player stands at the top, next to the round pad. */
export default function HandPadArt() {
  const id = useId();
  const body = "M-16.3 -19.4Q0 -21.4 16.3 -19.4V4A16.3 16.3 0 0 1 -16.3 4Z";

  return (
    <g>
      <defs>
        <linearGradient id={`${id}ring`} x2="1" y2="1">
          <stop offset="0" stopColor="#d5d9df" />
          <stop offset="0.35" stopColor="#7d848e" />
          <stop offset="0.6" stopColor="#a9afb8" />
          <stop offset="1" stopColor="#4b5059" />
        </linearGradient>
        <radialGradient id={`${id}pad`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#53556a" />
          <stop offset="1" stopColor="#363848" />
        </radialGradient>
        <linearGradient id={`${id}body`} x2="1" y2="1">
          <stop offset="0" stopColor="#3a3c42" />
          <stop offset="1" stopColor="#121316" />
        </linearGradient>
      </defs>
      <StandLegs x={0} y={0} r={31} turn={60} stand={{ edge: "#1b1e23", shine: "#59626f" }} />
      <g transform="rotate(180) scale(1.25)">
        <path d={body} transform="translate(-1 -1.6)" fill="#0b1220" opacity={0.28} />
        <path d={body} fill={`url(#${id}body)`} stroke="#08090b" strokeWidth={0.4} />
        <rect x={-4.9} y={-18.7} width={9.8} height={5.4} rx={0.4} fill="#050607" />
        <rect x={-4} y={-18} width={8} height={4} fill="#3f7fd6" />
        <path d="M-3.4 -17H-1M-2 -15.6H2.8" stroke="#eaf2ff" strokeWidth={0.55} />
        <path d="M-2.4 -19.6H2.4" stroke="#08090b" strokeWidth={0.8} strokeLinecap="round" />
        {[[-11, -17.6], [-14, -15], [12, -18]].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={1.35} fill="#0a0b0d" stroke="#6b7480" strokeWidth={0.3} />
            <path d={`M${x} ${y}v-1.2`} stroke="#ffffff" strokeWidth={0.4} />
          </g>
        ))}
        {[[-7.4, -17], [-8, -13.4], [14.6, -15.6], [13, -11.4]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r={0.8} fill="#e3e1de" stroke="#6b7480" strokeWidth={0.2} />
        ))}
        {[[-2.4, -12.7], [0, -12.7], [2.4, -12.7], [6, -17], [7.7, -17.9], [9.4, -17], [7.7, -16.1], [7.2, -14.9], [10.4, -14.9]].map(([x, y]) => (
          <rect key={`${x} ${y}`} x={x - 0.7} y={y - 0.28} width={1.4} height={0.56} rx={0.15} fill="#dfe1e5" />
        ))}
        {[[7.3, -13.3, 0], [10.5, -13.3, 0], [-11, -12.3, -40], [-13, -10.4, -40]].map(([x, y, turn]) => (
          <rect key={x} transform={`translate(${x} ${y}) rotate(${turn})`} x={-1.2} y={-0.6} width={2.4} height={1.2} rx={0.2} fill="#ece4df" stroke="#a65b56" strokeWidth={0.15} />
        ))}
        <circle cx={-14.8} cy={-7.8} r={0.9} fill="#050607" stroke="#4b5563" strokeWidth={0.2} />
        <g transform="translate(0 4)">
          <circle r={15.7} fill={`url(#${id}ring)`} stroke="#23262b" strokeWidth={0.35} />
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 36 + 18})`}>
              <circle cx={14.4} r={0.55} fill="#2a2d33" stroke="#d5d9df" strokeWidth={0.15} />
            </g>
          ))}
          <circle r={13.1} fill={`url(#${id}pad)`} stroke="#0b0c10" strokeWidth={0.5} />
          <g fill="none" stroke="#0b0c10" strokeWidth={0.5}>
            <path d={`M-13.1 0H-2.9M2.9 0H13.1M0 -13.1V-2.9M0 2.9V13.1M${pointAt(180, 10)}A10 10 0 0 1 ${pointAt(0, 10)}`} />
            {[202.5, 225, 247.5, 292.5, 315, 337.5].map((angle) => <path key={angle} d={`M${pointAt(angle, 10)}L${pointAt(angle, 13.1)}`} />)}
            <circle r={2.9} />
          </g>
        </g>
      </g>
    </g>
  );
}
