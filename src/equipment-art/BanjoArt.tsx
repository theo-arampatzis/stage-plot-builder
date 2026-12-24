import { useId } from "react";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";

const center = 29.5;
const hooks = Array.from({ length: 20 }, (_, index) => index * 18 + 9);

/** Five-string banjo on a stand, facing the audience. */
export default function BanjoArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}skin`} cx="42%" cy="38%" r="70%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#f3efe4" />
          <stop offset="1" stopColor="#d6cdb8" />
        </radialGradient>
        <linearGradient id={`${id}wood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c47a3a" />
          <stop offset="1" stopColor="#5a2810" />
        </linearGradient>
        <linearGradient id={`${id}rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#a8b0ba" />
          <stop offset="1" stopColor="#5b6470" />
        </linearGradient>
      </defs>

      <GuitarStand y={45} />
      <circle cx={2} cy={center + 2.5} r={18} fill="#0b1220" opacity={0.25} />
      <circle cy={center} r={18} fill={`url(#${id}wood)`} stroke="#33140a" strokeWidth={0.8} />
      <circle cy={center} r={17} fill="none" stroke="#f3dcae" strokeWidth={0.4} />
      <circle cy={center} r={15.4} fill={`url(#${id}rim)`} stroke="#4b535f" strokeWidth={0.4} />
      <circle cy={center} r={13.6} fill={`url(#${id}skin)`} stroke="#4b535f" strokeWidth={0.5} />
      <circle cy={center} r={11.8} fill="none" stroke="#cfc5ae" strokeWidth={0.3} />
      {hooks.map((angle) => (
        <g key={angle} transform={`translate(0 ${center}) rotate(${angle})`}>
          <rect x={-0.6} y={-16.4} width={1.2} height={3} rx={0.4} fill="#eef1f5" stroke="#4b535f" strokeWidth={0.25} />
        </g>
      ))}

      <path d="M-2-38L-3.4-41L-3.8-49.6Q-1.8-52.4 0-50.4Q1.8-52.4 3.8-49.6L3.4-41L2-38Z" fill="#4a2112" stroke="#220d05" strokeWidth={0.4} />
      <path d="M0-47.6L1.2-45.4L0-43.2L-1.2-45.4Z" fill="#dff3ee" />
      {[-1, 1].flatMap((side) =>
        [-42.6, -47.4].map((y) => (
          <g key={`${side}${y}`}>
            <rect x={side * 5.3 - 1.2} y={y - 0.8} width={2.4} height={1.6} rx={0.8} fill="#f3efe0" stroke="#8b8470" strokeWidth={0.25} />
            <circle cx={side * 2.1} cy={y} r={0.55} fill="#e5e7eb" />
          </g>
        )),
      )}
      <path d="M-2.2-15.4L-4.6-16.6" stroke="#5b6470" strokeWidth={0.9} />
      <rect x={-6.6} y={-17.8} width={2.4} height={1.6} rx={0.8} fill="#f3efe0" stroke="#8b8470" strokeWidth={0.25} />

      <GuitarNeck bottom={17} top={-38} wood="#8a4a24" fretboard="#2b150b" strings={5} bridgeY={43.4} />
      <path d="M-4 36.8H4L3.4 38.2H2.2L1.8 37.8H-1.8L-2.2 38.2H-3.4Z" fill="#a9632c" stroke="#4a2112" strokeWidth={0.25} />
      <path d="M-2.4 42H2.4L1.8 47H-1.8Z" fill="#d5dae1" stroke="#4b535f" strokeWidth={0.35} />
      <GuitarStandRests y={46} />
    </g>
  );
}
