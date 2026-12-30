import { useId } from "react";
import { BridgeAndTailpiece } from "./ElectricGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { Pegs, Posts, RoundKnobs } from "./HardwareParts";

const body =
  "M-2.4 10.2C-3.6 11.2-5.2 11.4-6.6 11.9C-7.8 12.4-8 13.2-7.9 14.4L-6.7 25.8L-22.4 54.6C-23 56-22 57-20.4 56.7C-11 55.6 4 51.6 16.8 45.2C17.8 44.6 18 43.8 17.6 42.8L12 26L18.8 4.2C19.2 2.4 17.6 1.2 16 2.2L7.4 9.8C5.6 11.2 3.6 10.4 1.4 6.6V10.2Z";

const posts = [0, 1, 2, 3, 4, 5].map((i): [number, number] => [-1.8 + i * 1.42, -39.4 - i * 2]);

/** Electric guitar with a long, angular body, on a stand. */
export default function AngularGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a92a39" />
          <stop offset="0.5" stopColor="#7f1524" />
          <stop offset="1" stopColor="#470a13" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
      </defs>
      <GuitarStand y={50} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#2e060c" strokeWidth={0.6} />
      <g clipPath={`url(#${id}clip)`} fill="none" stroke="#470a13" strokeWidth={0.45} opacity={0.6}>
        <path d="M-6 12C-5 26-12 40-14 58M-5 28C-6 40-9 48-8 58M-1 37C-2 44-1 50-3 58M5 37C4 44 7 48 5 56M10 10C8 24 12 36 11 50M14 4C11 16 9 24 12 34" />
      </g>
      <path d="M17.4 4.4L10.8 26L16.4 43" fill="none" stroke="#e58a93" strokeWidth={0.5} opacity={0.85} strokeLinejoin="round" />
      <path d="M-6.4 14.4L-5.4 24.6" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.45} strokeLinecap="round" />
      <path d="M-7.8 31L-19.6 53" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.3} strokeLinecap="round" />
      {[13, 23.6].map((y) => (
        <g key={y}>
          <rect x={-4.6} y={y} width={9.2} height={4.8} rx={0.4} fill="#0b0d10" stroke="#59626f" strokeWidth={0.25} />
          {[1.4, 3.4].map((row) => (
            <g key={row}>
              <rect x={-3.6} y={y + row - 0.85} width={7.2} height={1.7} rx={0.8} fill="#2b3037" />
              {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((x) => (
                <circle key={x} cx={x} cy={y + row} r={0.32} fill="#dfe4ea" />
              ))}
            </g>
          ))}
        </g>
      ))}
      <BridgeAndTailpiece y={30} />
      <circle cx={9} cy={31} r={0.9} fill="#dfe4ea" stroke="#23272e" strokeWidth={0.3} />
      <RoundKnobs at={[[10.6, 36.6, 1.6], [12.4, 41.4, 1.6], [7.8, 42.8, 1.6]]} fill="#15181c" stroke="#8b95a3" />
      <Pegs at={posts.map(([x, y]) => [x - 1.9, y - 1.5])} posts={posts} metal="#e5e9ee" size={0.75} />
      <path
        d="M-1.9-35C-2-36.6-3.2-37.8-4.1-38.2L5.4-51.4C7-53.4 9.4-54.6 10.6-53.6C11-52.6 9.4-50.2 7.6-47.4C5-43 4-39 2.4-36.6L1.9-35Z"
        fill="#17191d"
        stroke="#0b0d10"
        strokeWidth={0.4}
      />
      <path d="M9.4-52.6C7-48.6 4-43.6 2.6-39.4" fill="none" stroke="#8b95a3" strokeWidth={0.3} opacity={0.8} strokeLinecap="round" />
      <Posts at={posts} size={0.68} />
      <GuitarNeck bottom={12.8} top={-35} wood="#6b2417" fretboard="#6b4a30" strings={6} bridgeY={31} scale={65} fretCount={22} />
      <GuitarStandRests y={51} reach={7} />
    </g>
  );
}
