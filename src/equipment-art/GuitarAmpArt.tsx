import { useId } from "react";

/** Combo guitar amp, about 66 cm wide. Seen from above and slightly in front, facing the audience. */
export default function GuitarAmpArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#23262c" />
          <stop offset="1" stopColor="#474c55" />
        </linearGradient>
        <linearGradient id={`${id}front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c3037" />
          <stop offset="1" stopColor="#111317" />
        </linearGradient>
        <linearGradient id={`${id}cloth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d3c39c" />
          <stop offset="1" stopColor="#8f7d57" />
        </linearGradient>
        <radialGradient id={`${id}cone`}>
          <stop offset="0" stopColor="#2b2417" stopOpacity="0.55" />
          <stop offset="0.75" stopColor="#2b2417" stopOpacity="0.38" />
          <stop offset="1" stopColor="#2b2417" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}panel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3e3b3" />
          <stop offset="1" stopColor="#b8934a" />
        </linearGradient>
        <pattern id={`${id}weave`} width={2} height={2} patternUnits="userSpaceOnUse">
          <path d="M0 0L2 2M2 0L0 2" stroke="#5e4f31" strokeWidth={0.3} opacity={0.6} />
        </pattern>
        <pattern id={`${id}tolex`} width={1.6} height={1.6} patternUnits="userSpaceOnUse">
          <circle cx={0.4} cy={0.4} r={0.25} fill="#ffffff" opacity={0.09} />
          <circle cx={1.2} cy={1.2} r={0.25} fill="#000000" opacity={0.35} />
        </pattern>
      </defs>

      <rect x={-33} y={-21} width={69} height={49} rx={4} fill="#0b1220" opacity={0.25} />
      <rect x={-33} y={-24} width={66} height={25} rx={3} fill={`url(#${id}top)`} />
      <rect x={-33} y={-24} width={66} height={25} rx={3} fill={`url(#${id}tolex)`} />

      <path d="M-13-15C-13-19 13-19 13-15" fill="none" stroke="#0a0b0d" strokeWidth={4} strokeLinecap="round" />
      <path d="M-12-15.8C-10-18.6 10-18.6 12-15.8" fill="none" stroke="#5b616b" strokeWidth={1} strokeLinecap="round" />
      <rect x={-16} y={-17} width={5} height={4} rx={1} fill="#c9ced6" />
      <rect x={11} y={-17} width={5} height={4} rx={1} fill="#c9ced6" />

      <rect x={-29} y={-9} width={58} height={8} rx={1} fill={`url(#${id}panel)`} stroke="#6f5524" strokeWidth={0.4} />
      {[-17, -10, -3, 4, 11].map((x, index) => (
        <g key={x} transform={`translate(${x} -5) rotate(${index * 38 - 80})`}>
          <circle r={2.5} fill="#15171b" />
          <circle r={1.6} fill="#3d424b" />
          <line y1={-0.6} y2={-2.3} stroke="#ffffff" strokeWidth={0.5} />
        </g>
      ))}
      {[-26, -22.5].map((x) => (
        <circle key={x} cx={x} cy={-5} r={1.2} fill="#0d0e10" stroke="#e9edf2" strokeWidth={0.5} />
      ))}
      <circle cx={18.5} cy={-5} r={1.5} fill="#ef4444" stroke="#7f1d1d" strokeWidth={0.4} />
      <circle cx={18.1} cy={-5.4} r={0.5} fill="#fecaca" />
      <rect x={23} y={-7} width={2.6} height={4} rx={0.6} fill="#e5e7eb" stroke="#4b5563" strokeWidth={0.4} />

      <path d="M-33 1H33V21Q33 24 30 24H-30Q-33 24-33 21Z" fill={`url(#${id}front)`} />
      <rect x={-29.5} y={4} width={59} height={16.5} rx={1.4} fill={`url(#${id}cloth)`} />
      <ellipse cx={-14} cy={12.3} rx={13} ry={7.6} fill={`url(#${id}cone)`} />
      <ellipse cx={14} cy={12.3} rx={13} ry={7.6} fill={`url(#${id}cone)`} />
      <rect x={-29.5} y={4} width={59} height={16.5} rx={1.4} fill={`url(#${id}weave)`} stroke="#efe6cc" strokeWidth={0.7} />
      <line x1={-32} y1={1} x2={32} y2={1} stroke="#767d88" strokeWidth={0.5} />

      {[-1, 1].map((side) => (
        <g key={side} fill="#c9ced6" stroke="#6b7280" strokeWidth={0.3}>
          <path d={`M${side * 33}-19V-21Q${side * 33}-24 ${side * 30}-24H${side * 28}Z`} />
          <path d={`M${side * 33} 19V21Q${side * 33} 24 ${side * 30} 24H${side * 28}Z`} />
        </g>
      ))}
    </g>
  );
}
