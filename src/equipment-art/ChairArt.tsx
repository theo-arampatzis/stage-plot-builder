import { useId } from "react";

/** Chair, about 46 cm wide. Seen from above, with its back at the top, so whoever sits on it faces the audience. */
export default function ChairArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}seat`} cx="42%" cy="35%" r="80%">
          <stop offset="0" stopColor="#5b6675" />
          <stop offset="0.6" stopColor="#3b4452" />
          <stop offset="1" stopColor="#222932" />
        </radialGradient>
        <linearGradient id={`${id}back`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6c7889" />
          <stop offset="1" stopColor="#2b333f" />
        </linearGradient>
        <linearGradient id={`${id}steel`}>
          <stop offset="0" stopColor="#8d97a5" />
          <stop offset="0.45" stopColor="#f1f4f8" />
          <stop offset="1" stopColor="#6b7480" />
        </linearGradient>
      </defs>

      <rect x={-19} y={-20} width={43} height={46} rx={7} fill="#0b1220" opacity={0.25} />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M20.4-17V17.6" stroke="#4b5563" strokeWidth={3.4} strokeLinecap="round" />
          <path d="M20.4-17V17.6" stroke="#cbd2dc" strokeWidth={2} strokeLinecap="round" />
          <circle cx={20} cy={21.4} r={2.4} fill="#1f242b" />
          <path d="M20 17V21" stroke="#9aa4b2" strokeWidth={2.4} />
        </g>
      ))}
      <path d="M-18-13H18Q19.6 4 18 17Q17.6 21 13.6 21.4Q0 23-13.6 21.4Q-17.6 21-18 17Q-19.6 4-18-13Z" fill={`url(#${id}seat)`} stroke="#171c23" strokeWidth={0.6} />
      <path d="M-15.4-10Q-16.4 4-15 16Q-14.6 18.4-12.4 18.8Q0 20 12.4 18.8Q14.6 18.4 15 16Q16.4 4 15.4-10" fill="none" stroke="#8c98a8" strokeWidth={0.5} strokeDasharray="1.6 1.2" opacity={0.7} />
      <path d="M-9-4Q0-7 9-4" fill="none" stroke="#8c98a8" strokeWidth={0.8} strokeLinecap="round" opacity={0.35} />
      {/* The back. */}
      <path d="M-21-12Q-23-20-17-21.4Q0-26 17-21.4Q23-20 21-12Q19.6-10.4 17-11.4Q0-15.4-17-11.4Q-19.6-10.4-21-12Z" fill={`url(#${id}back)`} stroke="#171c23" strokeWidth={0.6} />
      <path d="M-17.6-19Q0-23.4 17.6-19" fill="none" stroke="#a9b4c3" strokeWidth={0.8} strokeLinecap="round" opacity={0.7} />
      {[-13, 13].map((x) => (
        <rect key={x} x={x - 1.2} y={-15.6} width={2.4} height={4.4} rx={0.8} fill={`url(#${id}steel)`} />
      ))}
    </g>
  );
}
