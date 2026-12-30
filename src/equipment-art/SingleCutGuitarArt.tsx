import { useId } from "react";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { Headstock, Humbucker, Knobs, TuneBridge } from "./ElectricGuitarParts";

const body =
  "M-3 7C-6 4-10 3.4-13 5.6C-16.4 8.4-15.6 13.4-13.6 16.6C-12.4 19-13.4 21-15 23.4C-17.4 27-18 30-17.6 33C-17 40.6-9 44 0 44C9 44 17 40.6 17.6 33C18 29 16 26 14 23C12.4 20.4 12.4 18 13.4 15C15 10.6 15.4 6.4 12.6 5.6C9.6 4.8 9.6 9 7.4 11.2C5.8 12.8 4 12.6 1.5 11.6V7Z";

/** Electric guitar with one cutaway and a carved sunburst top, on a stand. */
export default function SingleCutGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}body`} cx="50%" cy="58%" r="58%">
          <stop offset="0" stopColor="#f6b84a" />
          <stop offset="0.5" stopColor="#dd7f27" />
          <stop offset="0.82" stopColor="#8f2a17" />
          <stop offset="1" stopColor="#4a100c" />
        </radialGradient>
      </defs>
      <GuitarStand y={42} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#3b0d0a" strokeWidth={0.6} />
      <path d={body} transform="translate(0 1.3) scale(0.945)" fill="none" stroke="#f3e3b8" strokeWidth={0.7} />
      <path d="M-13 10C-12.6 14-10.8 16-11.6 20" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.5} strokeLinecap="round" />
      <path d="M5.4 14C8 14 9.6 13 10.4 15C11 18 8.6 22 10 26L5.6 27.4Z" fill="#f3e3b8" stroke="#9c8a5c" strokeWidth={0.3} />
      <Humbucker y={16.4} metal="#e6c766" />
      <Humbucker y={26} metal="#e6c766" />
      <TuneBridge y={30.6} metal="#e6c766" />
      <Knobs at={[[8.8, 30], [13, 28.6], [8, 35.4], [12.6, 34]]} fill="#e9b949" stroke="#5a3408" />
      <circle cx={-10.4} cy={10} r={1.4} fill="#f3e3b8" stroke="#9c8a5c" strokeWidth={0.3} />
      <path d="M-10.4 10L-9.6 8.8" stroke="#15181c" strokeWidth={0.6} strokeLinecap="round" />
      <Headstock metal="#e6c766" />
      <GuitarNeck bottom={12.6} top={-35} wood="#6b2f17" fretboard="#3a2015" strings={6} bridgeY={31} />
      <GuitarStandRests y={43} />
    </g>
  );
}
