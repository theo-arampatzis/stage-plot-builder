import { useId } from "react";

/** Floor monitor from above, about 60 cm wide. The speaker faces the musician at the top. */
export default function MonitorArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}grille`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b7482" />
          <stop offset="1" stopColor="#2f353e" />
        </linearGradient>
        <linearGradient id={`${id}back`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a4049" />
          <stop offset="1" stopColor="#14171b" />
        </linearGradient>
        <radialGradient id={`${id}cone`}>
          <stop offset="0" stopColor="#0b0d10" stopOpacity="0.2" />
          <stop offset="0.3" stopColor="#0b0d10" stopOpacity="0.75" />
          <stop offset="0.85" stopColor="#0b0d10" stopOpacity="0.5" />
          <stop offset="1" stopColor="#0b0d10" stopOpacity="0.1" />
        </radialGradient>
        <pattern id={`${id}mesh`} width={1.8} height={1.8} patternUnits="userSpaceOnUse">
          <circle cx={0.45} cy={0.45} r={0.42} fill="#0b0d10" opacity={0.7} />
          <circle cx={1.35} cy={1.35} r={0.42} fill="#0b0d10" opacity={0.7} />
        </pattern>
      </defs>

      <path d="M-26-18H30L33 24H-29Z" fill="#0b1220" opacity={0.25} />
      <path d="M-27-20H27L31 13V19Q31 21 29 21H-29Q-31 21-31 19V13Z" fill="#1b1f24" />
      <path d="M-24.5-17.5H24.5L27.8 9.5H-27.8Z" fill={`url(#${id}grille)`} />
      <ellipse cx={-9} cy={-3.5} rx={14} ry={11.5} fill={`url(#${id}cone)`} />
      <ellipse cx={-9} cy={-3.5} rx={4.4} ry={3.7} fill="#4b535f" opacity={0.7} />
      <rect x={9.5} y={-10} width={13} height={13} rx={1.5} fill="#0b0d10" opacity={0.45} />
      <ellipse cx={16} cy={-3.5} rx={3.4} ry={3} fill="#0b0d10" opacity={0.6} />
      <path d="M-24.5-17.5H24.5L27.8 9.5H-27.8Z" fill={`url(#${id}mesh)`} stroke="#8a94a3" strokeWidth={0.6} />
      <path d="M-31 13H31V19Q31 21 29 21H-29Q-31 21-31 19Z" fill={`url(#${id}back)`} />
      <line x1={-30.5} y1={13} x2={30.5} y2={13} stroke="#79828f" strokeWidth={0.5} />
      <rect x={-8} y={15} width={16} height={3.6} rx={1.8} fill="#07080a" stroke="#59626e" strokeWidth={0.4} />
      <circle cx={24} cy={16.8} r={1} fill="#4ade80" />
    </g>
  );
}
