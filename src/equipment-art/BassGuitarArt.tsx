import { useId } from "react";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";

const body =
  "M-3 12C-5 11-6 5-9 0C-11-4-15.5-3-15 2C-14.6 9-11 13-12 19C-13 24-17 27-17 35C-17 44-9 47 0 47C10 47 17 43 17 34C17 27 11.5 25 11.5 20C11.5 15 14 13 13.6 9C13 5 9 5 7 9C5.5 11.5 5 12 3 12Z";

/** Bass guitar on a stand, facing the audience. Its neck is longer than the electric guitar's. */
export default function BassGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}body`} cx="45%" cy="60%" r="65%">
          <stop offset="0" stopColor="#c0392f" />
          <stop offset="0.6" stopColor="#8a1c17" />
          <stop offset="1" stopColor="#3f0a08" />
        </radialGradient>
      </defs>
      <GuitarStand y={45} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#2b0605" strokeWidth={0.6} />
      <path d="M-14 1C-13.4 9-10 13-11 19" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.4} strokeLinecap="round" />
      <path
        d="M-3 13C-6 12-7 10-9 9C-8 14-8.6 18-9.4 23C-10 27-10 30-8 31C-3 30 2 34 5 39C8 42 13 40 12.6 36C12 32 8 30 8.4 24C8.6 19 9.6 16 9 13C7 13 5 14 3 13Z"
        fill="#17191d"
        stroke="#4b535f"
        strokeWidth={0.4}
      />
      <rect x={-4.6} y={23} width={5} height={3.4} rx={0.7} fill="#0b0c0e" stroke="#8a94a3" strokeWidth={0.35} />
      <rect x={-0.4} y={26.8} width={5} height={3.4} rx={0.7} fill="#0b0c0e" stroke="#8a94a3" strokeWidth={0.35} />
      <rect x={-4} y={36} width={8} height={4.4} rx={0.7} fill="#cfd5dd" stroke="#5b6470" strokeWidth={0.35} />
      {[
        [8.6, 31],
        [9.8, 35.4],
      ].map(([x, y]) => (
        <circle key={y} cx={x} cy={y} r={1.6} fill="#cfd5dd" stroke="#4b5563" strokeWidth={0.35} />
      ))}
      <path d="M-2-46C-3-49-5.4-52-5-58C-4.6-61.6-0.6-62.6 2-61C4-59.6 3.2-56 2.4-54C1.8-51 2-48 2-46Z" fill="#dcae6d" stroke="#7c5426" strokeWidth={0.4} />
      {[-49.5, -52.8, -56, -59].map((y) => (
        <g key={y}>
          <circle cx={-7} cy={y} r={1.3} fill="#e5e7eb" stroke="#6b7280" strokeWidth={0.3} />
          <rect x={-6} y={y - 0.35} width={2.6} height={0.7} fill="#9aa3b0" />
          <circle cx={-1.6} cy={y} r={0.8} fill="#cbd2db" />
        </g>
      ))}
      <GuitarNeck bottom={17} top={-46} wood="#dcae6d" fretboard="#4a2d18" strings={4} bridgeY={38} />
      <GuitarStandRests y={46} />
    </g>
  );
}
