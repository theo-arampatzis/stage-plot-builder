import { useId } from "react";
import { ThreeAndThreeHeadstock } from "./ElectricGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { RoundKnobs } from "./HardwareParts";

const body =
  "M-2.6 8.2C-5.4 9.2 -7.4 5.8 -10.2 5.8C-13.4 6 -15 9.4 -14.6 12.2C-14.2 16 -11.6 17.4 -11.8 20.6C-12 25 -19.4 27.4 -19.4 37C-19.4 48 -9 53 0 53C9 53 19.4 48 19.4 37C19.4 27.4 12 25 11.8 20.6C11.6 17.4 14.2 16 14.6 12.2C15 9.4 13.4 6 10.2 5.8C7.4 5.8 5.4 9.2 2.6 8.2Z";

/** Large hollow electric guitar with a vibrato arm, on a stand. */
export default function HollowBodyGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}body`} cx="40%" cy="46%" r="68%">
          <stop offset="0" stopColor="#7fae93" />
          <stop offset="0.45" stopColor="#4c7d64" />
          <stop offset="1" stopColor="#264a3a" />
        </radialGradient>
      </defs>
      <GuitarStand y={46} />
      <g transform="translate(0 -2.4) scale(0.955)">
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#14291f" strokeWidth={0.6} />
      <path d={body} transform="translate(0 1.4) scale(0.965)" fill="none" stroke="#f7e6c0" strokeWidth={0.65} />
      <path d="M-12.4 10C-12.6 14-10 16.4-10 20.4" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.55} strokeLinecap="round" />
      <path d="M-17 36C-17 42-13.6 47-8 49" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.35} strokeLinecap="round" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          {[
            { color: "#14291f", width: 1.9 },
            { color: "#f7e6c0", width: 1.2 },
          ].map(({ color, width }) => (
            <g key={color}>
              <path d="M-8 24C-10.6 23.6-10.2 27-10.4 30.2C-10.6 33.6-10.4 36.8-13 36.6" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
              <circle cx={-8} cy={24.4} r={width * 0.6} fill={color} />
              <circle cx={-13} cy={36.2} r={width * 0.6} fill={color} />
            </g>
          ))}
        </g>
      ))}
      <path d="M3.4 10.4C6.6 11.4 8.4 15 9.2 19C9.8 22.6 12 24.4 11.6 26.8C11.2 28.8 9.4 29.6 8.2 28.4C6.6 26.8 4.6 26.6 3.4 25Z" fill="#6b2417" stroke="#f7e6c0" strokeWidth={0.35} />
      <path d="M5 14.6Q6.6 15 6.8 17M7 21Q8.6 22 8.4 24" fill="none" stroke="#b5562f" strokeWidth={0.7} strokeLinecap="round" />
      {[13, 22].map((y) => (
        <g key={y}>
          <rect x={-4.5} y={y} width={9} height={4.6} rx={0.4} fill="#15181c" />
          <rect x={-3.6} y={y + 0.4} width={7.2} height={3.8} rx={0.3} fill="#f4f5f7" stroke="#8b95a3" strokeWidth={0.2} />
          <path d={`M-2.6 ${y + 1.5}H2.6M-2.6 ${y + 3.1}H2.6`} stroke="#23272e" strokeWidth={0.6} />
        </g>
      ))}
      <rect x={-4.4} y={30} width={8.8} height={1.5} rx={0.7} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.3} />
      <path d="M-2.8 43H2.8L1.7 52.4H-1.7Z" fill="#e5e9ee" stroke="#5b6470" strokeWidth={0.35} />
      <path d="M-1.6 44.6H1.6L0.9 50.8H-0.9Z" fill="#23272e" />
      <g fill="#e5e9ee" stroke="#5b6470" strokeWidth={0.35}>
        <rect x={-4.4} y={38} width={1.3} height={6} rx={0.5} />
        <rect x={3.1} y={38} width={1.3} height={6} rx={0.5} />
        <rect x={-4.6} y={38} width={9.2} height={1.5} rx={0.7} />
        <rect x={-4.6} y={42.4} width={9.2} height={1.6} rx={0.7} />
      </g>
      <path d="M4 41C7 39.8 8.2 34.6 7.4 28.4" fill="none" stroke="#5b6470" strokeWidth={1.9} strokeLinecap="round" />
      <path d="M4 41C7 39.8 8.2 34.6 7.4 28.4" fill="none" stroke="#eef1f5" strokeWidth={1.3} strokeLinecap="round" />
      <RoundKnobs at={[[10.2, 38.6, 1.35], [16, 36.8, 1.35], [13.4, 41.6, 1.35], [10.4, 10.6, 1.35]]} fill="#e2b04a" stroke="#6f4407" />
      <circle cx={-10.4} cy={11} r={0.9} fill="#dfe4ea" stroke="#14291f" strokeWidth={0.3} />
      <ThreeAndThreeHeadstock shape="M-1.9-35L-3.9-38.8L-3.6-46L-4.3-49.6C-2.4-49.8-1.4-51.6 0-51.8C1.4-51.6 2.4-49.8 4.3-49.6L3.6-46L3.9-38.8L1.9-35Z" edge="#f7e6c0" metal="#e5e9ee" />
      <GuitarNeck bottom={12.4} top={-35} wood="#f7e6c0" fretboard="#6b3a22" strings={6} bridgeY={39} scale={65} fretCount={22} />
      </g>
      <GuitarStandRests y={47} reach={7} />
    </g>
  );
}
