import { useId } from "react";
import { SixInLineHeadstock } from "./ElectricGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { RoundKnobs } from "./HardwareParts";

const body =
  "M-2.4 8.8C-5 9-7 6.6-10.4 6.6C-13.6 6.8-15 9.6-14.6 13C-14 16.6-12 18.6-12 22.4C-12.4 28.6-17.2 32.4-17.2 40C-17 47.6-9.6 50.8 0 50.8C9.6 50.8 17.2 47.6 17.2 39.6C17 32.4 11.5 28 11.4 21.4C11.4 17 14.6 15.2 14.5 11C14.3 8 12.6 6.6 11 7.6C9.2 8.8 9.6 11.8 7.4 13.8C5.4 15.4 3 14.6 1.4 12.6V8.8Z";

/** Electric guitar with one cutaway and a slab body, on a stand. */
export default function TStyleGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd08a" />
          <stop offset="0.5" stopColor="#f2ab52" />
          <stop offset="1" stopColor="#c47a26" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
      </defs>
      <GuitarStand y={45} />
      <g transform="translate(0 -2) scale(0.955)">
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#7a4711" strokeWidth={0.6} />
      <g clipPath={`url(#${id}clip)`} fill="none" stroke="#c47a26" strokeWidth={0.4} opacity={0.5}>
        <path d="M-13 6C-12 20-15 34-13 52M-10.6 6C-10 20-12 36-9.6 52M-6 28C-7 36-5 44-6 52M6 28C7 38 5 44 6.4 52M13.6 30C12.6 38 15 44 13 52" />
      </g>
      <path d="M-13.2 10C-13.4 15-10.8 18-10.8 22" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.7} strokeLinecap="round" />
      <path
        d="M-2.6 10.4C-7 12.6-9.2 17.6-9 22.6C-9 25-8.8 27-8.4 28.2H12.4C13 25.6 10.6 22 11 18.6C11.4 15.6 13.6 14 13.4 10.8C13.2 8.6 11.6 8 11 9.4C10 12.6 8.6 15.8 4.6 15.8H-2.6Z"
        fill="#17191d"
        stroke="#0b0d10"
        strokeWidth={0.35}
      />
      <path d="M-7.6 21C-7.4 17-5.8 14-3.4 12" fill="none" stroke="#8b95a3" strokeWidth={0.4} opacity={0.8} strokeLinecap="round" />
      <rect x={-3.7} y={16.8} width={7.4} height={2} rx={0.9} fill="#e5e9ee" stroke="#5b6470" strokeWidth={0.3} />
      <rect x={-4.7} y={26.8} width={9.4} height={10.4} rx={0.5} fill="#e5e9ee" stroke="#5b6470" strokeWidth={0.35} />
      <g transform="rotate(13 0 30)">
        <rect x={-3.9} y={28.8} width={7.8} height={2.4} rx={1.1} fill="#15181c" />
        {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((x) => (
          <circle key={x} cx={x} cy={30} r={0.32} fill="#cbd2db" />
        ))}
      </g>
      {[-2.6, 0, 2.6].map((x) => (
        <rect key={x} x={x - 1.15} y={33.6} width={2.3} height={1.7} rx={0.5} fill="#d9a43a" stroke="#6f4407" strokeWidth={0.25} />
      ))}
      <rect x={8} y={27.2} width={3.5} height={16.6} rx={1.7} fill="#e5e9ee" stroke="#5b6470" strokeWidth={0.35} />
      <path d="M9.7 29.6V32" stroke="#15181c" strokeWidth={1.2} strokeLinecap="round" />
      <RoundKnobs at={[[9.75, 35.8, 1.3], [9.75, 40.6, 1.3]]} fill="#b4bcc7" stroke="#4b5563" />
      <SixInLineHeadstock
        shape="M-1.9-35C-2-36.2-3.4-36.6-3.5-38.2C-2.8-42-1.4-47-0.8-50.6C-0.4-53 0.8-53.8 2.6-53.4C4.6-52.8 5-51 4.4-49.8C3.6-48.6 4.4-47 4.6-45C4.6-42 3-40 2.6-38C2.4-36.6 2-36 1.9-35Z"
        fill="#efb960"
        stroke="#7c5426"
      />
      <GuitarNeck bottom={15.4} top={-35} wood="#efb960" fretboard="#f4c878" marks="#23272e" strings={6} bridgeY={34.4} scale={65} fretCount={22} />
      </g>
      <GuitarStandRests y={46} reach={7} />
    </g>
  );
}
