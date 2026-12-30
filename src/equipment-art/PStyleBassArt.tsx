import { useId } from "react";
import { BassBridge, MapleHeadstock } from "./BassGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { RoundKnobs } from "./HardwareParts";

const body =
  "M-2.4 5C-5.4 5.4-6 2-6.6-1C-7.2-3.4-8-4.2-9-4C-11.4-3.4-12.2 0-12.1 4C-11.8 9.6-9.8 12.8-10 17.6C-10.3 22.4-15 25.6-15.2 32C-15.2 41-6 45.2 3.4 45.2C11.4 45 15.6 40.6 15.4 33.4C15.2 27.4 11 23.4 11 18C11.2 14.4 13.8 13 13.5 9.4C13.2 6.6 11.4 5 9.8 5.4C7.8 6.2 8.6 9.2 7 10.8C5.6 12 4 12 1.4 11V5Z";

/** Bass guitar with a split pickup, on a stand. */
export default function PStyleBassArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf4" />
          <stop offset="0.55" stopColor="#ebe6d3" />
          <stop offset="1" stopColor="#bdb496" />
        </linearGradient>
      </defs>
      <GuitarStand y={44} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#5d5640" strokeWidth={0.6} />
      <path d="M-10.6 0C-10.8 7-8 11-8.4 17" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.9} strokeLinecap="round" />
      <path
        d="M-4.6 8C-3.4 6.4-2.6 8-2.6 9.6V13.2H3C7 13.6 8.6 11.4 9.6 8C10.2 6.6 11.4 8 11.3 10.4C11.2 14 8.8 17 8.8 21C9 26 13 30 12.9 35C12.6 40 9.4 43.6 7.2 43.4C5.4 43 6.6 41 7.6 39.4C9 37 9.4 32.6 6 31.2C2 30-3 30.8-5.4 29.6C-7.8 28.2-6.8 24-5.6 21.6C-4 18-4.2 12-4.6 8Z"
        fill="#17191d"
        stroke="#0b0d10"
        strokeWidth={0.35}
      />
      {[
        [-4.8, 23],
        [-0.4, 26.4],
      ].map(([x, y]) => (
        <g key={y}>
          <rect x={x} y={y} width={5.2} height={2.8} rx={0.7} fill="#0b0c0e" stroke="#8a94a3" strokeWidth={0.3} />
          {[1, 2.05, 3.15, 4.2].map((step) => (
            <circle key={step} cx={x + step} cy={y + 1.4} r={0.35} fill="#cbd2db" />
          ))}
        </g>
      ))}
      <RoundKnobs at={[[9.9, 32.4, 1.4], [10.4, 37.2, 1.4], [8.2, 41.2, 0.8]]} fill="#dfe4ea" stroke="#4b5563" />
      <BassBridge y={37.6} height={4.6} />
      <MapleHeadstock />
      <GuitarNeck bottom={13} top={-46} wood="#e2ab62" fretboard="#edbd78" marks="#23272e" strings={4} bridgeY={40} scale={86} fretCount={20} />
      <GuitarStandRests y={45} reach={6} />
    </g>
  );
}
