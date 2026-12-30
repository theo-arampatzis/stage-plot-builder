import { useId } from "react";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { Headstock, Humbucker, Knobs, TuneBridge } from "./ElectricGuitarParts";

const body =
  "M-3 11C-5 11 -5.4 8 -7 5C-9 1 -14.4 0.6 -16 5C-17.4 9.4 -14.4 13 -14.2 17C-14 21 -19.6 23.4 -20 31C-20.4 40.4 -10 45 0 45C10 45 20.4 40.4 20 31C19.6 23.4 14 21 14.2 17C14.4 13 17.4 9.4 16 5C14.4 0.6 9 1 7 5C5.4 8 5 11 3 11Z";

/** Semi-hollow electric guitar with f-holes, on a stand. */
export default function SemiHollowGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}body`} cx="50%" cy="58%" r="58%">
          <stop offset="0" stopColor="#6fa8dc" />
          <stop offset="0.55" stopColor="#2f6fad" />
          <stop offset="1" stopColor="#142f5c" />
        </radialGradient>
      </defs>
      <GuitarStand y={43} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#0c1c38" strokeWidth={0.6} />
      <path d={body} transform="translate(0 1.3) scale(0.95)" fill="none" stroke="#f3e3b8" strokeWidth={0.7} />
      <path d="M-13.6 6.6C-13.8 11-11.8 13-12 16.6" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.5} strokeLinecap="round" />
      {[1, -1].map((side) => (
        <path key={side} d="M-11.4 21.4C-13.4 20.6-13.6 18.2-11.8 18C-10 18-10 20.6-11 23.6L-12.4 29.4C-13.4 32.4-13.4 35-11.6 35C-9.8 34.8-10 32.4-12 31.6" transform={`translate(${side * -1.6} 0) scale(${side} 1)`} fill="none" stroke="#0a0f1c" strokeWidth={1.1} strokeLinecap="round" />
      ))}
      <path d="M5.4 14.6L8.4 14C9 18 7.6 23 8.4 27L5.6 28Z" fill="#1b1e23" stroke="#0b0d10" strokeWidth={0.3} />
      <Humbucker y={16} metal="#dfe4ea" />
      <Humbucker y={25.6} metal="#dfe4ea" />
      <TuneBridge y={30.2} metal="#dfe4ea" />
      <Knobs at={[[6.6, 33.6], [10.2, 37.6], [6, 38], [14, 38.6]]} fill="#e9b949" stroke="#23272e" />
      <Headstock />
      <GuitarNeck bottom={12} top={-35} wood="#6b2f17" fretboard="#3a2015" strings={6} bridgeY={31} />
      <GuitarStandRests y={44} />
    </g>
  );
}
