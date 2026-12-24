import { useId } from "react";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";

const body =
  "M-3 7C-5 7-6 4-9 0C-11-3-15-2-14.5 2C-14 7-11 10-12 15C-13 20-17 23-17 31C-17 40-9 44 0 44C9 44 17 40 17 31C17 24 12 21 11.5 16C11 12 13.5 9 13 5C12.5 1 9 1 7 4C5.5 6.5 5 7 3 7Z";

/** Electric guitar on a stand, facing the audience. */
export default function ElectricGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fdccb" />
          <stop offset="0.5" stopColor="#3fae9c" />
          <stop offset="1" stopColor="#1c6b62" />
        </linearGradient>
      </defs>
      <GuitarStand y={42} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#124842" strokeWidth={0.6} />
      <path d="M-13.5 1C-13 7-10 10-11 15" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.5} strokeLinecap="round" />
      <path
        d="M-3 8C-6 8-8 6-10 5C-9 11-9 15-9.5 19C-10 24-11 27-10 30C-4 28 2 32 6 37C10 39 14 35 12 31C8 28 8 22 8.5 17C8.8 13 9 11 9 8C7 8 5 9 3 8Z"
        fill="#fbf8ee"
        stroke="#b8b29c"
        strokeWidth={0.35}
      />
      {[14, 20, 26].map((y) => (
        <rect key={y} x={-4} y={y} width={8} height={2.4} rx={1.2} fill="#ffffff" stroke="#6b7280" strokeWidth={0.35} transform={y === 26 ? "rotate(-10 0 27)" : undefined} />
      ))}
      <rect x={-3.8} y={31} width={7.6} height={3.4} rx={0.6} fill="#cfd5dd" stroke="#5b6470" strokeWidth={0.35} />
      {[
        [8.4, 26],
        [9.4, 30.4],
        [8.6, 34.6],
      ].map(([x, y]) => (
        <circle key={y} cx={x} cy={y} r={1.4} fill="#fffdf6" stroke="#8b8470" strokeWidth={0.35} />
      ))}
      <path d="M-2-35C-3-38-5-41-4.6-46C-4.4-49-1-50 1.4-49C3.4-48 3-45 2.2-43C1.6-40 2-37 2-35Z" fill="#dcae6d" stroke="#7c5426" strokeWidth={0.4} />
      {[-37.5, -39.5, -41.5, -43.5, -45.5, -47.2].map((y, i) => (
        <g key={y}>
          <rect x={-6.8 + (i < 2 ? 1.2 : 0)} y={y - 0.6} width={2.4} height={1.2} rx={0.6} fill="#e5e7eb" stroke="#6b7280" strokeWidth={0.2} />
          <circle cx={-2.6 + i * 0.1} cy={y} r={0.5} fill="#cbd2db" />
        </g>
      ))}
      <GuitarNeck bottom={11} top={-35} wood="#dcae6d" fretboard="#5a3820" strings={6} bridgeY={32} />
      <GuitarStandRests y={43} />
    </g>
  );
}
