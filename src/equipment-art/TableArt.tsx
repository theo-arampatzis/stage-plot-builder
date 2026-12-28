import { useId } from "react";

const planks = [-32, -16, 0, 16];

/** Wooden table, 120 × 70 cm. Seen from above and slightly in front, facing the audience. */
export default function TableArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9824c" />
          <stop offset="1" stopColor="#dcab72" />
        </linearGradient>
        <linearGradient id={`${id}leg`}>
          <stop offset="0" stopColor="#6b7480" />
          <stop offset="0.4" stopColor="#aab3bf" />
          <stop offset="1" stopColor="#3f4752" />
        </linearGradient>
      </defs>

      <rect x={-57} y={-31} width={121} height={75} rx={3} fill="#0b1220" opacity={0.22} />
      {[-54, 49].map((x) => (
        <g key={x}>
          <rect x={x} y={34} width={5} height={10} fill={`url(#${id}leg)`} />
          <rect x={x - 0.6} y={42.6} width={6.2} height={2.4} rx={1} fill="#1f242b" />
        </g>
      ))}
      <rect x={-60} y={-35} width={120} height={70} rx={2.4} fill={`url(#${id}top)`} />
      <g fill="none" stroke="#8a5628" strokeWidth={0.45} opacity={0.5}>
        {planks.map((y, index) => (
          <g key={y} transform={`translate(${index % 2 ? 9 : 0} ${y})`}>
            <path d="M-56 3C-30 1-8 5 18 3S44 2 48 3.4M-56 7.4C-36 9.4-14 5.6 8 7.6S38 9 48 7.4M-56 12C-34 10.4-8 13.6 14 11.8S40 12.6 48 11.4" />
            <path d="M-22 7.6Q-14 3.6-6 7.4Q-14 11-22 7.6M-18 7.5Q-14 5.6-10 7.4Q-14 9.2-18 7.5" />
          </g>
        ))}
      </g>
      <path d="M-60-19H60M-60-3H60M-60 13H60" stroke="#7a4a20" strokeWidth={0.7} opacity={0.75} />
      <path d="M-58-34H58" stroke="#f0cd9c" strokeWidth={0.7} strokeLinecap="round" opacity={0.7} />
      {/* The front edge. */}
      <path d="M-60 32H60V36Q60 38.4 57.6 38.4H-57.6Q-60 38.4-60 36Z" fill="#8a5628" />
      <path d="M-60 32H60" stroke="#f3d3a5" strokeWidth={0.8} />
      <rect x={-60} y={-35} width={120} height={73.4} rx={2.4} fill="none" stroke="#5b3413" strokeWidth={0.6} />
    </g>
  );
}
