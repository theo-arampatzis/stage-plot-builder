import { useId } from "react";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { InlineHeadstock, Knobs } from "./ElectricGuitarParts";

const body =
  "M-3 8C-5 5-8 3.5-11.5 4.5C-15.5 5.6-16 10-14.5 14C-13 18-13.5 20-15 23.5C-16.5 27-17.2 29-17 32C-16.5 40-9 44 0 44C9 44 16.5 40 17 32C17.2 28 14.5 24.5 13 21C11.8 18 12.2 15 13.4 11.5C14.6 7.5 13.5 3.8 10.5 3.5C7.5 3.2 7 6 6 9C5 11.4 3.6 11.6 1.5 11V8Z";

/** Electric guitar with one cutaway, a slab body and a bright sound, on a stand. */
export default function TStyleGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7d38a" />
          <stop offset="0.5" stopColor="#e5ab4a" />
          <stop offset="1" stopColor="#a86a1c" />
        </linearGradient>
      </defs>
      <GuitarStand y={42} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#6e430f" strokeWidth={0.6} />
      <path d="M-13.4 8C-13.4 13-11.6 16-12.6 20" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.5} strokeLinecap="round" />
      <path
        d="M-3 9C-6 6.4-9.6 5.8-11.6 7.6C-13.4 9.6-12 13.4-10.6 16C-9.4 18.6-9.8 21-11 24C-8 26-5 25.4-4.6 27H5.4C6 24 9.4 22 9.6 18.4C9.8 15.4 9 13.4 6.6 12.8C5 13.4 4 13 3 13Z"
        fill="#1b1e23"
        stroke="#0b0d10"
        strokeWidth={0.35}
      />
      <rect x={-3.6} y={14.6} width={7.2} height={2.4} rx={1.2} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.3} />
      <rect x={-5} y={25} width={10} height={9.6} rx={0.8} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.4} />
      <rect x={-4} y={26.6} width={8} height={2.2} rx={1.1} fill="#15181c" transform="rotate(-12 0 27.6)" />
      {[-2.6, 0, 2.6].map((x) => (
        <rect key={x} x={x - 1.1} y={31} width={2.2} height={1.8} rx={0.8} fill="#c98f3a" stroke="#6e430f" strokeWidth={0.25} />
      ))}
      <rect x={8.6} y={23.6} width={3.8} height={14} rx={1.9} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.4} transform="rotate(-6 10.5 30)" />
      <path d="M10 26.4L11 25" stroke="#15181c" strokeWidth={1.1} strokeLinecap="round" />
      <Knobs at={[[10.5, 30.2], [11, 34.4]]} fill="#aab3bf" stroke="#343a43" />
      <InlineHeadstock fill="#e8c07d" stroke="#7c5426" />
      <GuitarNeck bottom={12} top={-35} wood="#e8c07d" fretboard="#d8a45a" strings={6} bridgeY={32} />
      <GuitarStandRests y={43} />
    </g>
  );
}
