import { useId } from "react";
import { SixInLineHeadstock } from "./ElectricGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { RoundKnobs } from "./HardwareParts";

const body =
  "M-2.4 7C-6 7.4-7.6 4.6-8.2 1.8C-8.6-0.2-9.6-1.2-10.8-0.7C-13 0.4-13.2 4-12.6 7.4C-11.8 11.6-9.9 13.4-10 17.4C-10.2 23-14.5 26-14.5 33.6C-14.2 42-6 45.2 1.6 45.2C10 45.2 16.6 42 16.3 34.6C16 28 11.2 24 11.3 18.4C11.4 14.4 14.4 13 14.2 9.2C14 6.6 12.4 5 11 5.4C9 6 9.8 9 8.2 11C6.4 13 4 12.6 1.4 10.6V7Z";

/** Electric guitar with two horns, three slim pickups and worn paint, on a stand. */
export default function SStyleGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fe0bd" />
          <stop offset="0.5" stopColor="#5cbd96" />
          <stop offset="1" stopColor="#2f8263" />
        </linearGradient>
        <radialGradient id={`${id}wood`} cx="62%" cy="52%" r="62%">
          <stop offset="0" stopColor="#d9973f" />
          <stop offset="0.7" stopColor="#8a4d1c" />
          <stop offset="1" stopColor="#4a2510" />
        </radialGradient>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
      </defs>
      <GuitarStand y={42} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#1f5a45" strokeWidth={0.6} />
      <g clipPath={`url(#${id}clip)`}>
        <path d="M-16 29L-12.4 24.4L-11 22.8L-10.6 25L-9.4 26.6L-9.8 28.6L-8.4 30.4L-9.6 32L-8.8 34L-10.8 35.4L-11 37.6L-13 38L-16 40.6Z" fill={`url(#${id}wood)`} />
        <path d="M-7.4 11.6L-6.4 12.8L-7.2 13.6ZM11.8 41.4L14 39.4L13.4 42ZM-4 43.6L-1 44.2L-3.6 45.4ZM13.4 26.4L14.8 29L13.8 29Z" fill="#8a4d1c" />
      </g>
      <path d="M-11.4 1.6C-12 7-9 10.6-8.8 15.6" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.7} strokeLinecap="round" />
      <path
        d="M-5 8.6C-3.6 8.4-2.6 9-2.6 10V12.8H3C6.4 13.6 9 12.4 10.4 7.4C12 6.8 13 8.6 12.6 10.8C11.6 14 9.8 16 10 19.6C10 24.6 14 29 13.4 33.6C12.8 35.6 11.2 35.2 9.6 34C7.6 32.4 5.4 31 3.4 30H-4.6C-7.8 29-7.4 25-6.4 22.4C-5 18.6-4.6 13-5 8.6Z"
        fill="#eeddb8"
        stroke="#a18c5f"
        strokeWidth={0.35}
      />
      {[
        [13.9, 0],
        [19.7, 0],
        [25.6, 11],
      ].map(([y, turn]) => (
        <g key={y} transform={`rotate(${turn} 0 ${y + 1})`}>
          <rect x={-4.1} y={y} width={8.2} height={2.1} rx={1} fill="#faf0d4" stroke="#8b7a50" strokeWidth={0.3} />
          {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((x) => (
            <circle key={x} cx={x} cy={y + 1.05} r={0.3} fill="#4b5563" />
          ))}
        </g>
      ))}
      <rect x={-3.6} y={30.2} width={7.2} height={4} rx={0.5} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.35} />
      {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((x) => (
        <rect key={x} x={x - 0.38} y={30.9} width={0.76} height={2.5} rx={0.25} fill="#98a2b0" />
      ))}
      <RoundKnobs at={[[7.2, 24.8, 1.25], [9, 28.8, 1.25], [11.6, 32.4, 1.25]]} fill="#f6e9c8" stroke="#8b7a50" />
      <path d="M3.2 33C6 31.4 8.6 26.6 9 22.6L8.8 19" fill="none" stroke="#5b6470" strokeWidth={1} strokeLinecap="round" />
      <path d="M3.2 33C6 31.4 8.6 26.6 9 22.6L8.8 19" fill="none" stroke="#eef1f5" strokeWidth={0.55} strokeLinecap="round" />
      <path d="M9 22L8.8 18.8" stroke="#eeddb8" strokeWidth={1.3} strokeLinecap="round" />
      <g transform="translate(8.8 37) rotate(40)">
        <ellipse rx={3.7} ry={1.7} fill="#e5e9ee" stroke="#5b6470" strokeWidth={0.35} />
        <circle r={0.85} fill="#15181c" stroke="#8b95a3" strokeWidth={0.3} />
      </g>
      <SixInLineHeadstock
        shape="M-1.9-35C-2-36-3-36.4-3.2-38C-2.8-41-1.2-46-0.4-50C0-52.6 1.6-53.6 3.2-53.4C5.6-53 6.4-50.4 5.2-48.8C4.2-47.6 3.6-47.4 3.8-45.4C4-43 5.2-41.4 4.8-39.6C4-38 2.2-37.6 1.9-35Z"
        fill="#b67d45"
        stroke="#5e3416"
      />
      <GuitarNeck bottom={12.8} top={-35} wood="#b67d45" fretboard="#a56d38" marks="#23272e" strings={6} bridgeY={31} scale={65} fretCount={21} />
      <GuitarStandRests y={43} reach={7} />
    </g>
  );
}
