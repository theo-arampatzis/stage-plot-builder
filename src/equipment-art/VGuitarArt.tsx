import { useId } from "react";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { Humbucker, Knobs } from "./ElectricGuitarParts";

const body =
  "M-3 9C-5 9-6 10-7 13L-20.4 41.4C-21.8 45-19.6 47-16.4 46.6L-9.6 45.6C-7.6 45.2-6.6 44-6 42L-2 32.4C-1.2 30.6 1.2 30.6 2 32.4L6 42C6.6 44 7.6 45.2 9.6 45.6L16.4 46.6C19.6 47 21.8 45 20.4 41.4L7 13C6 10 5 9 3 9Z";

/** V-shaped electric guitar on a stand. */
export default function VGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6b7482" />
          <stop offset="0.4" stopColor="#23272e" />
          <stop offset="1" stopColor="#08090b" />
        </linearGradient>
      </defs>
      <GuitarStand y={42} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#000000" strokeWidth={0.6} />
      <path d={body} transform="translate(0 2.2) scale(0.92)" fill="none" stroke="#f1f5f9" strokeWidth={0.8} />
      <path d="M-8.6 18L-17 36.4" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.35} strokeLinecap="round" />
      <Humbucker y={15.4} metal="#15181c" />
      <Humbucker y={23} metal="#15181c" />
      <rect x={-4.4} y={27} width={8.8} height={1.6} rx={0.7} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.3} />
      <Knobs at={[[9.6, 30], [11.8, 34.6], [14, 39.2]]} fill="#dc2626" stroke="#ffffff" />
      {[-1, 1].map((side) =>
        [-38.8, -42, -45.2].map((y, i) => (
          <rect key={`${side} ${y}`} x={side * (4.6 + i * 0.7) - 1.4} y={y - 0.7} width={2.8} height={1.4} rx={0.7} fill="#e5e7eb" stroke="#5b6470" strokeWidth={0.25} />
        )),
      )}
      <path d="M-2-35L-4.8-47L0-51L4.8-47L2-35Z" fill="#15181c" stroke="#f1f5f9" strokeWidth={0.45} strokeLinejoin="round" />
      {[-1, 1].map((side) =>
        [-38.8, -42, -45.2].map((y, i) => <circle key={`${side} ${y}`} cx={side * (1.6 + i * 0.5)} cy={y} r={0.5} fill="#dfe4ea" />),
      )}
      <GuitarNeck bottom={11} top={-35} wood="#3a2015" fretboard="#1b1512" strings={6} bridgeY={27.6} />
      <GuitarStandRests y={43} />
    </g>
  );
}
