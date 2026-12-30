import { useId } from "react";
import { BassBridge, MapleHeadstock } from "./BassGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { RoundKnobs } from "./HardwareParts";

const body =
  "M-2.4 5.2C-5 5.4-6.6 3.4-7.4 0C-8-3-9-4.6-10.6-4.5C-13-4.2-13.8-1-13.6 2.5C-13.2 8.5-10.4 11.5-10.6 16.5C-10.9 21.5-16.4 25-16.7 32C-16.7 41-7 46.6 4 47C12 47.2 17.4 44.4 17.2 39.4C17 33.4 11.4 28.6 11.3 23.6C11.3 18.6 14.2 15 14.1 10.4C14 7 12.6 4.7 10.8 4.7C8.6 4.8 9.4 8.4 7.8 10C6.4 11.4 4.4 11.4 1.4 10.2V5.2Z";

/** Bass guitar with a slanted body and two straight pickups, on a stand. */
export default function JStyleBassArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a515c" />
          <stop offset="0.35" stopColor="#1b1e23" />
          <stop offset="1" stopColor="#050607" />
        </linearGradient>
      </defs>
      <GuitarStand y={45} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#000000" strokeWidth={0.6} />
      <path d="M-12.4-1.6C-12.8 6-9.2 10-9.4 16" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.55} strokeLinecap="round" />
      <path d="M-15.4 32C-15 38.6-9 43.4-2 45" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.25} strokeLinecap="round" />
      <path
        d="M-5.4 6.8C-3.4 6.6-2.6 8-2.6 9.6V13H3C7 13.4 9.4 11.6 10.2 7.6C11 6 12.2 8.4 12.4 11C12.6 15.6 9.6 20.4 9.8 26L5 29.6C-4 28-7.6 28-7.9 25C-8 21.4-5 18-4.6 13.4C-4.4 11-4.8 9-5.4 6.8Z"
        fill="#23272e"
        stroke="#e5e9ee"
        strokeWidth={0.4}
      />
      {[22.6, 32].map((y) => (
        <g key={y}>
          <rect x={-4.7} y={y} width={9.4} height={2.5} rx={0.8} fill="#08090b" stroke="#6b7482" strokeWidth={0.3} />
          {[-3, -2, -1, 0, 1, 2, 3].map((x) => (
            <circle key={x} cx={x} cy={y + 1.25} r={0.3} fill="#cbd2db" />
          ))}
        </g>
      ))}
      <path
        d="M5 29.4C7 26.6 9 26 10 27C11 29.4 12.6 31.4 14.8 35C16.6 37.6 15.8 39.6 13.6 38.8C10 36 7.4 32.6 5 29.4Z"
        fill="#e5e9ee"
        stroke="#5b6470"
        strokeWidth={0.35}
      />
      <RoundKnobs at={[[8, 28.9, 1.35], [10.2, 32, 1.25], [12.4, 34.9, 1]]} fill="#15181c" stroke="#6b7482" />
      <circle cx={14.3} cy={37.3} r={0.5} fill="#15181c" />
      <BassBridge y={38} height={5} />
      <MapleHeadstock />
      <GuitarNeck bottom={13} top={-46} wood="#e2ab62" fretboard="#edbd78" marks="#23272e" strings={4} bridgeY={40} scale={86} fretCount={20} />
      <GuitarStandRests y={46} reach={6} />
    </g>
  );
}
