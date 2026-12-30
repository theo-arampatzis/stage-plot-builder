import { useId } from "react";
import { BassBridge } from "./BassGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { Pegs, Posts, RoundKnobs } from "./HardwareParts";

const body =
  "M-2.4 7C-5 6.4-6 4-6.5 0.6C-7-2.6-7.6-4.4-9-4.2C-11.8-3.8-12.6-0.6-12.4 3C-12 8.6-9.6 11.6-9.7 16C-9.9 21.6-14.6 25-14.7 32C-14.6 39.6-8 44-0.4 44.4C6 44.8 17 42.6 17.5 33.4C17.6 26 11.8 22.6 12 18C12.2 14.6 14.8 13 14.5 9.6C14.2 7 12.4 5.6 10.8 6.2C8.8 7 9.4 10 7.8 12C6.4 13.6 4 13.2 1.4 10.6V7Z";
const posts: [number, number][] = [[-2.4, -50.8], [-1.4, -55.5], [-0.2, -60.5], [2.4, -53.2]];

/** Bass guitar with an egg-shaped pickguard and one large pickup, on a stand. */
export default function MmStyleBassArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9b568" />
          <stop offset="0.5" stopColor="#d0924a" />
          <stop offset="1" stopColor="#9a6128" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
      </defs>
      <GuitarStand y={43} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#5b3514" strokeWidth={0.6} />
      <g clipPath={`url(#${id}clip)`} fill="none" stroke="#7d4b1c" strokeWidth={0.45} opacity={0.55}>
        <path d="M-10.4-5C-12 4-7 12-8.4 20C-9.6 28-14 32-11 46M-8.6-5C-9 4-5 14-7 22C-9 30-11 36-7.6 46M-13.4 26C-15 32-13 38-11 42" />
        <path d="M12.8 5C14 12 9.6 18 11 24C13 30 18 34 14.4 44M10.6 6C11.4 12 8.6 16 9 22M-4 36C-2 40-4 44-3 46M4 45C8 43 12 44 15 40" />
      </g>
      <path d="M-11-1C-11.4 6-8.2 10-8.4 16" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.6} strokeLinecap="round" />
      <path d="M-3 13.6C-7 15.4-8.4 21-8.2 26.6C-8 32.6-4 35.6 0.6 35.6C5.6 35.6 9.2 32 9.2 26.4C9.2 20.6 7 15 3 13.6Z" fill="#15181c" stroke="#0b0d10" strokeWidth={0.35} />
      <rect x={-4.7} y={28} width={9.4} height={5} rx={0.7} fill="#2b3037" stroke="#59626f" strokeWidth={0.3} />
      {[-2.7, -0.9, 0.9, 2.7].map((x) =>
        [29.4, 31.6].map((y) => <circle key={`${x} ${y}`} cx={x} cy={y} r={0.6} fill="#e5e9ee" />),
      )}
      <path
        d="M9.8 24.8C12 24 13.6 25.4 14.4 28.4C15.6 33 14.4 38 10.6 41C8.6 42.4 6.6 42 7.2 40.4C8.4 38.6 10.6 37 10.9 33C11 29.6 9.2 27.6 9 26Q9 25 9.8 24.8Z"
        fill="#eef1f5"
        stroke="#5b6470"
        strokeWidth={0.35}
      />
      <RoundKnobs at={[[11.4, 27, 1.2], [13, 31.4, 1.2], [12.4, 36, 1.2], [9.3, 39.9, 1.2]]} fill="#343a43" stroke="#0b0d10" />
      <BassBridge y={37.6} height={5.6} />
      <Pegs at={[[-6.2, -52], [-5.2, -56.8], [-4, -61.8], [6.8, -54.4]]} posts={posts} metal="#e5e9ee" />
      <path
        d="M-1.9-46C-2-48-4.6-48-4.7-50C-4-54.6-2.6-59-1.8-63.6C-1.4-66.2 0.2-67 1.8-66.6C3.4-66.2 4.4-65.2 4.5-64C2.6-62.6 2.8-60 3.6-57C4.2-54.6 5.4-53 5-50.8C4.4-49 2-48.6 1.9-46Z"
        fill="#cf8f4b"
        stroke="#6b3f17"
        strokeWidth={0.4}
      />
      <Posts at={posts} />
      <GuitarNeck bottom={13} top={-46} wood="#cf8f4b" fretboard="#dca564" marks="#23272e" strings={4} bridgeY={40} scale={86} fretCount={20} />
      <GuitarStandRests y={44} reach={6} />
    </g>
  );
}
