import { useId } from "react";
import { BassKnobs, BassPegs, BassPosts } from "./BassGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";

const body =
  "M-2.6 6C-4 8.4-8 8-10.2 9.4C-12.8 11.2-12.6 14.4-11.4 16.4C-9.2 20.6-8.6 24-8.8 28C-9.2 34-12.4 38.4-14.8 43C-16.4 46.4-14.6 49-11 48.9C-6 49-0.6 47.8 3.6 46.4C7.6 45.2 11.6 43 15 41.2C17 40 17.2 38.4 16.2 36C14.8 32.6 12.2 29.4 12.3 25.4C12.6 20.4 17 14 17.3 7.6C17.4 4 15.8 2 13.6 2.1C10.4 2.4 10 7 6.8 7.6C4.8 7.8 3.4 5.8 1.6 5Z";
const posts: [number, number][] = [[-2, -51.6], [-0.9, -55], [0.3, -58.4], [1.4, -61.8]];

/** Bass guitar with a slanted, winged body, on a stand. */
export default function WingedBassArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}body`} cx="50%" cy="54%" r="52%">
          <stop offset="0" stopColor="#c8703a" />
          <stop offset="0.4" stopColor="#93441c" />
          <stop offset="0.72" stopColor="#3d190b" />
          <stop offset="1" stopColor="#0c0706" />
        </radialGradient>
      </defs>
      <GuitarStand y={45} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#050302" strokeWidth={0.6} />
      <path d="M-5.2 9V48M5.4 8V45" stroke="#1c0a05" strokeWidth={0.45} opacity={0.75} />
      <path d="M-3.6 14V47M-1.4 14V47M1.4 14V46.6M3.6 14V46" stroke="#5a2411" strokeWidth={0.35} opacity={0.6} />
      <path d="M-10.6 11.6C-11.2 14-7.6 19-7.6 26" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.45} strokeLinecap="round" />
      <path d="M-13.4 45.6C-13 47.4-9 47.4-5 46.8" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.5} strokeLinecap="round" />
      <path d="M5.6 8.6C8.6 8.6 10.4 5.4 12 3.9C13.4 2.8 15.4 3.2 15.9 5.4C16.4 9.6 14 14.6 12 19.6C10.6 23.4 8.6 27.4 5.8 31Z" fill="#f4f5f7" stroke="#8b95a3" strokeWidth={0.35} />
      {[21, 31].map((y) => (
        <rect key={y} x={-4.6} y={y} width={9.2} height={3.9} rx={0.5} fill="#1b1e23" stroke="#59626f" strokeWidth={0.35} />
      ))}
      <rect x={-4.3} y={38} width={8.6} height={3.8} rx={0.6} fill="#15181c" stroke="#59626f" strokeWidth={0.35} />
      {[-2.7, -0.9, 0.9, 2.7].map((x) => (
        <rect key={x} x={x - 0.5} y={38.7} width={1} height={2} rx={0.3} fill="#6b7482" />
      ))}
      <BassKnobs at={[[8, 33.4, 1.25], [8.2, 37.4, 1.25], [8.2, 41.2, 1.25]]} fill="#0b0d10" stroke="#6b7482" />
      <circle cx={12.4} cy={38.4} r={0.7} fill="#cbd2db" stroke="#0b0d10" strokeWidth={0.25} />
      <BassPegs at={[[-5.7, -51.8], [-4.5, -55.6], [-3.3, -59.4], [-2.1, -63.2]]} posts={posts} metal="#59626f" />
      <path
        d="M-1.9-46C-2-48.4-4-49-4.5-50.2C-3-54.6-1-59-0.3-63.6C-0.3-66.8 0.6-69 3-69C5.4-69 6.4-67.4 6.3-65.4C6-60 5.6-55 5.2-50.4C4.4-49.4 2.2-48.6 1.9-46Z"
        fill="#17191d"
        stroke="#000000"
        strokeWidth={0.4}
      />
      <path d="M5.3-66C5-60 4.7-55 4.3-51.2" fill="none" stroke="#8b95a3" strokeWidth={0.35} opacity={0.8} strokeLinecap="round" />
      <path d="M-0.9-47.6L0.6-53L2-47.6Z" fill="#343a43" stroke="#8b95a3" strokeWidth={0.25} />
      <BassPosts at={posts} metal="#8b95a3" />
      <GuitarNeck bottom={13} top={-46} wood="#7a4a24" fretboard="#8f6236" strings={4} bridgeY={40} scale={86} fretCount={20} />
      <GuitarStandRests y={46} reach={6} />
    </g>
  );
}
