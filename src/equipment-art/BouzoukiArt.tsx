import { useId } from "react";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";

const body =
  "M0 2C-4 2-5 5-7.4 9C-11.6 15.4-16.4 21.6-16.4 31C-16.4 41.6-9 47 0 47C9 47 16.4 41.6 16.4 31C16.4 21.6 11.6 15.4 7.4 9C5 5 4 2 0 2Z";
const petal = "M0 0C-1.6-1.6-1.5-3.6 0-4.8C1.5-3.6 1.6-1.6 0 0Z";

/** Greek bouzouki with eight strings, on a stand and facing the audience. */
export default function BouzoukiArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}top`} cx="42%" cy="55%" r="65%">
          <stop offset="0" stopColor="#fbe3ae" />
          <stop offset="0.65" stopColor="#ecbf74" />
          <stop offset="1" stopColor="#bb7a35" />
        </radialGradient>
        <linearGradient id={`${id}plate`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5b2a1a" />
          <stop offset="1" stopColor="#26100a" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
      </defs>

      <GuitarStand y={45} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}top)`} />
      <g clipPath={`url(#${id}clip)`} stroke="#a9702f" strokeWidth={0.25} opacity={0.4}>
        {[-14.5, -12, -9.5, -7, -4.5, 4.5, 7, 9.5, 12, 14.5].map((x) => (
          <line key={x} x1={x} x2={x} y1={2} y2={47} />
        ))}
      </g>

      <path d="M-7 16C-3 13.6 3 13.6 7 16C10.4 19 10.8 27 8.8 32C6 35.4-6 35.4-8.8 32C-10.8 27-10.4 19-7 16Z" fill={`url(#${id}plate)`} stroke="#f3dcae" strokeWidth={0.45} />
      <circle cy={22} r={4.9} fill="#f3e9d2" />
      <circle cy={22} r={4.3} fill="#120a07" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${side * 6.6} 29.4)`}>
          {[0, 72, 144, 216, 288].map((angle) => (
            <path key={angle} d={petal} transform={`rotate(${angle}) scale(0.5)`} fill="#dff3ee" stroke="#5fa39a" strokeWidth={0.3} />
          ))}
          <circle r={0.6} fill="#f0b53f" />
          <path d={`M${side * 0.6}-3C${side * 1.6}-5.6 ${side * 1.2}-8 ${side * 0.4}-10`} fill="none" stroke="#dff3ee" strokeWidth={0.5} strokeLinecap="round" />
          <ellipse cx={side * 1.9} cy={-6.4} rx={0.55} ry={1.2} fill="#dff3ee" transform={`rotate(${side * 35} ${side * 1.9} -6.4)`} />
        </g>
      ))}

      <path d={body} fill="none" stroke="#3a1a0c" strokeWidth={1.4} />
      <path d={body} fill="none" stroke="#3a1a0c" strokeWidth={1.5} transform="translate(0 1.5) scale(0.95)" />
      <path d={body} fill="none" stroke="#eefaf6" strokeWidth={0.8} strokeDasharray="1.3 0.7" transform="translate(0 1.5) scale(0.95)" />

      <path d="M-6 38.4H6L5 40H-5Z" fill="#3a1a0c" />
      <rect x={-3.4} y={38.3} width={6.8} height={0.6} fill="#fdfbf4" />
      <path d="M-3 44H3L2.4 47.6H-2.4Z" fill="#d5dae1" stroke="#6b7482" strokeWidth={0.3} />

      <path d="M-2-42L-3.4-44.6L-3-56.6Q0-58.6 3-56.6L3.4-44.6L2-42Z" fill="#4a2112" stroke="#220d05" strokeWidth={0.4} />
      <path d={petal} transform="translate(0 -47.6) scale(1.05)" fill="#dff3ee" />
      {[-1, 1].flatMap((side) =>
        [-45.8, -48.8, -51.8, -54.8].map((y) => (
          <g key={`${side}${y}`}>
            <rect x={side * 4.9 - 1.1} y={y - 0.75} width={2.2} height={1.5} rx={0.7} fill="#f3efe0" stroke="#8b8470" strokeWidth={0.25} />
            <circle cx={side * 1.9} cy={y} r={0.5} fill="#e5e7eb" />
          </g>
        )),
      )}
      <GuitarNeck bottom={16} top={-42} wood="#8a5a30" fretboard="#2b150b" strings={8} bridgeY={44.4} />
      <GuitarStandRests y={46} />
    </g>
  );
}
