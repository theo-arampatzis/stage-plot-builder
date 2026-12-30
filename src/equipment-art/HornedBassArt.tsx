import { useId } from "react";
import { BassKnobs, BassPegs, BassPosts } from "./BassGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";

const body =
  "M-2.6 12C-7.6 11-12.6 7.4-12.9 2.8C-12.9 1.6-12.2 1.6-12.1 0.8C-12.6-0.8-13.8-1.5-15-1.5C-16.8-1.4-17.2 0.2-17 2.4C-16.6 8-12.6 15-12 22.4C-11.7 29-13.4 32.6-15.8 35.8C-18 38.6-18.4 41.4-16.6 44.4C-13 49.4-4 51-0.2 50.9C7 51 14.6 47.6 17.6 41.4C20 34.4 13.6 28.6 11.6 22.4C10.2 17.2 14 15 13.8 10.8C13.6 8.6 12 8 10.8 8.8C10 9.4 10.6 10.4 9.8 11.4C8.4 13 5 13.4 2.6 13.4Z";
const posts: [number, number][] = [[-2.2, -55.4], [-2.2, -60], [3.2, -53.6], [2.9, -58.8]];

/** Bass guitar with long, curved horns and a white pickguard, on a stand. */
export default function HornedBassArt() {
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
      <GuitarStand y={48} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#000000" strokeWidth={0.6} />
      <path d="M-2.6 12.4C-8 11.4-13 7.6-13.3 2.8M2.6 13.8C6 13.8 9 13.2 10.2 11.6" fill="none" stroke="#f1f5f9" strokeWidth={0.55} />
      <path d="M-15.8 1.2C-15.2 8-11.4 15-10.9 22" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.45} strokeLinecap="round" />
      <path d="M-16.4 41C-15 46-8 49-2 49.4" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.3} strokeLinecap="round" />
      <path
        d="M-6 13.8H9C10 13.8 9.8 15 9.8 17C9.8 22 12 26 14 29.4C16.4 33 17.8 36 17.2 39C16.4 43 14 46 11.4 46C9.4 46 8.6 44 8.4 41V25.6Q8.4 24.6 7.4 24.6H-5Q-6.2 24.6-6.1 23.4Z"
        fill="#fbfcfd"
        stroke="#8b95a3"
        strokeWidth={0.3}
      />
      <rect x={-3.8} y={17} width={7.6} height={2.6} rx={0.9} fill="#15181c" stroke="#59626f" strokeWidth={0.3} />
      <rect x={-7.8} y={27.4} width={15.6} height={7} rx={0.7} fill="#dfe4ea" stroke="#4b5563" strokeWidth={0.35} />
      <rect x={-5} y={29} width={10} height={3.9} rx={0.4} fill="#0b0d10" />
      {[-6.4, 6.4].map((x) => (
        <rect key={x} x={x - 0.8} y={29} width={1.6} height={3.9} rx={0.5} fill="#23272e" />
      ))}
      <BassKnobs at={[[13.7, 33.4, 1.35], [11, 36.6, 1.35], [14.2, 38.6, 1.35], [11.4, 42, 1.35]]} fill="#15181c" stroke="#59626f" />
      <circle cx={11.3} cy={29.6} r={0.7} fill="#cbd2db" stroke="#4b5563" strokeWidth={0.25} />
      <path d="M-5.2 38.6H5.2L4.5 45.6L3.7 50.4H-3.7L-4.5 45.6Z" fill="#e5e9ee" stroke="#5b6470" strokeWidth={0.35} />
      <path d="M-4.4 45.8H4.4" stroke="#4b5563" strokeWidth={0.7} />
      {[-2.7, -0.9, 0.9, 2.7].map((x) => (
        <rect key={x} x={x - 0.55} y={39.4} width={1.1} height={3.6} rx={0.3} fill="#8b95a3" />
      ))}
      <BassPegs at={[[-6.4, -55], [-6.4, -59.6], [7, -53], [6.9, -58.4]]} posts={posts} metal="#6b7482" />
      <path
        d="M-1.9-46C-2-48.6-4.8-50.6-4.9-51.8C-4.4-54-4-58-4-61C-4-64-3-65.4-1.6-65.4C-0.2-65.2 0.2-64.4 0-62.6C1.8-61.8 4.2-62.2 5.9-62.8C4.8-59.6 4.6-56 5.2-52.4C6-50.6 5.8-50.2 5-49.6C3.4-48.8 2.6-48 1.9-46Z"
        fill="#17191d"
        stroke="#000000"
        strokeWidth={0.4}
      />
      <path d="M-1.4-47.8L-0.8-53.6C-0.2-57 0.8-59.6 1.9-60.8L1.8-54L2.2-47.8Z" fill="#fbfcfd" stroke="#8b95a3" strokeWidth={0.25} />
      <BassPosts at={posts} />
      <GuitarNeck bottom={13.6} top={-46} wood="#5a2411" fretboard="#7a3a1c" marks="#f4f0e4" hasTriangleMarks strings={4} bridgeY={40} scale={86} fretCount={20} />
      <GuitarStandRests y={49} reach={6} />
    </g>
  );
}
