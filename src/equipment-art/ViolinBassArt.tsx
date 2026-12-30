import { useId } from "react";
import { BassKnobs, BassPegs, BassPosts } from "./BassGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";

const body =
  "M-2.9 6C-3 10 -5.4 12 -8.4 14.4C-11.6 17 -12.2 21.4 -11.9 26.4C-9.6 26.8 -7.8 29 -7.7 31.6C-7.6 34.6 -9.6 36.8 -12.6 36.8C-13.4 39.6 -13.9 44 -13.4 47.6C-12.6 53.4 -7 56.4 0 56.4C7 56.4 12.6 53.4 13.4 47.6C13.9 44 13.4 39.6 12.6 36.8C9.6 36.8 7.6 34.6 7.7 31.6C7.8 29 9.6 26.8 11.9 26.4C12.2 21.4 11.6 17 8.4 14.4C5.4 12 3 10 2.9 6Z";
const posts: [number, number][] = [[-1.7, -52.4], [-1.5, -57.4], [2.9, -52.4], [3.2, -57.6]];

/** Small hollow bass guitar in the shape of a violin, on a stand. */
export default function ViolinBassArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}body`} cx="48%" cy="64%" r="56%">
          <stop offset="0" stopColor="#f0a344" />
          <stop offset="0.42" stopColor="#d2752a" />
          <stop offset="0.75" stopColor="#7c2c12" />
          <stop offset="1" stopColor="#2b0d07" />
        </radialGradient>
      </defs>
      <GuitarStand y={45} />
      <g transform="translate(0 -3) scale(0.9)">
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#1c0805" strokeWidth={0.6} />
      <path d={body} transform="translate(0 1.7) scale(0.95)" fill="none" stroke="#f7e6c0" strokeWidth={0.55} />
      <path d="M-9.6 17.6C-10.4 20-10.2 22.6-10.2 24.6" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.6} strokeLinecap="round" />
      <path d="M-11.6 41C-12.2 46-11 50-8.4 52.4" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.5} strokeLinecap="round" />
      <path d="M3.2 12.8C7.4 16 10.2 18.4 10.4 22L10.2 26.2C8.2 27.6 6.6 29.8 6.7 32.2C6.8 34.6 7.6 36.4 8.8 37.4L3.2 38.2Z" fill="#eef0f3" stroke="#9aa3b0" strokeWidth={0.35} />
      {[17.4, 25].map((y) => (
        <g key={y}>
          <rect x={-5.1} y={y} width={10.2} height={3.9} rx={0.4} fill="#15181c" />
          <rect x={-3.8} y={y + 0.4} width={7.6} height={3.1} rx={0.3} fill="#f4f5f7" stroke="#8b95a3" strokeWidth={0.2} />
          {[-2.6, -0.9, 0.9, 2.6].map((x) => (
            <path key={x} d={`M${x} ${y + 1.2}v1.5`} stroke="#4b5563" strokeWidth={0.55} strokeLinecap="round" />
          ))}
        </g>
      ))}
      <path d="M-5 41.2Q0 39.4 5 41.2L4.8 39.6H-4.8Z" fill="#1b0f0a" stroke="#1b0f0a" strokeWidth={0.5} />
      <path d="M-3 46L-2 55.6M3 46L2 55.6M-0.9 46V55.8M0.9 46V55.8" stroke="#cbd2db" strokeWidth={0.35} />
      <rect x={-4.3} y={44.8} width={8.6} height={2.2} rx={0.4} fill="#e5e9ee" stroke="#5b6470" strokeWidth={0.35} />
      <g transform="translate(8.9 47) rotate(16)">
        <rect x={-1.9} y={-5.6} width={3.8} height={11.2} rx={0.5} fill="#f4f5f7" stroke="#8b95a3" strokeWidth={0.3} />
        {[-1.6, 0, 1.6].map((y) => (
          <rect key={y} x={-0.9} y={y - 0.4} width={1.8} height={0.8} rx={0.2} fill="#15181c" />
        ))}
        <BassKnobs at={[[0, -4, 1.1], [0, 4, 1.1]]} fill="#d9a43a" stroke="#6f4407" />
      </g>
      <BassPegs at={[[-5.6, -52], [-5.4, -57], [6.9, -52.2], [7.4, -57.4]]} posts={posts} metal="#f3efe0" />
      <path
        d="M-1.9-46C-2-48-3.1-49-3.1-50.4C-2.8-54-2.3-58-2.5-61.2C0.6-60.8 3.4-62.4 5.4-63.8C6.8-63.2 5.6-59 5-56L4.6-50.2C4.4-49 2.2-48 1.9-46Z"
        fill="#17100d"
        stroke="#000000"
        strokeWidth={0.4}
      />
      <BassPosts at={posts} />
      <GuitarNeck bottom={17} top={-46} wood="#5a2411" fretboard="#6b3319" strings={4} bridgeY={40} scale={86} fretCount={22} />
      </g>
      <GuitarStandRests y={46} reach={6} />
    </g>
  );
}
