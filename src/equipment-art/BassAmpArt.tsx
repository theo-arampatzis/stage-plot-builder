import { useId } from "react";

/** Bass head on a 4-speaker cabinet, about 62 cm wide. Seen from above and slightly in front. */
export default function BassAmpArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24282e" />
          <stop offset="1" stopColor="#4a515b" />
        </linearGradient>
        <linearGradient id={`${id}panel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef1f5" />
          <stop offset="1" stopColor="#98a2b0" />
        </linearGradient>
        <linearGradient id={`${id}front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#30353d" />
          <stop offset="1" stopColor="#0e1013" />
        </linearGradient>
        <radialGradient id={`${id}cone`}>
          <stop offset="0" stopColor="#c3cad4" />
          <stop offset="0.28" stopColor="#7b8593" />
          <stop offset="0.32" stopColor="#15181c" />
          <stop offset="0.8" stopColor="#6b7482" />
          <stop offset="1" stopColor="#0b0d10" />
        </radialGradient>
        <pattern id={`${id}mesh`} width={1.6} height={1.6} patternUnits="userSpaceOnUse">
          <path d="M0 0L1.6 1.6M1.6 0L0 1.6" stroke="#0b0d10" strokeWidth={0.28} />
        </pattern>
      </defs>

      <rect x={-29} y={-26} width={63} height={62} rx={3} fill="#0b1220" opacity={0.25} />
      <rect x={-31} y={-20} width={62} height={18} rx={2} fill={`url(#${id}top)`} />
      <rect x={-28} y={-32} width={56} height={20} rx={2} fill={`url(#${id}top)`} />
      <path d="M-10-24C-10-27.4 10-27.4 10-24" fill="none" stroke="#08090b" strokeWidth={3.2} strokeLinecap="round" />
      <rect x={-12.6} y={-25.6} width={4.6} height={3.4} rx={0.9} fill="#c9ced6" />
      <rect x={8} y={-25.6} width={4.6} height={3.4} rx={0.9} fill="#c9ced6" />
      {[-22, -20, -18, 18, 20, 22].map((x) => (
        <line key={x} x1={x} x2={x} y1={-29} y2={-20} stroke="#0b0d10" strokeWidth={0.8} strokeLinecap="round" />
      ))}

      <path d="M-28-15H28V-4H-28Z" fill="#15181c" />
      <rect x={-26.5} y={-13.6} width={53} height={8.4} rx={0.8} fill={`url(#${id}panel)`} stroke="#4b5563" strokeWidth={0.3} />
      {[-15, -8.5, -2, 4.5, 11].map((x, i) => (
        <g key={x} transform={`translate(${x} -9.4) rotate(${i * 34 - 60})`}>
          <circle r={2.4} fill="#111417" />
          <circle r={1.5} fill="#3d444e" />
          <line y1={-0.5} y2={-2.2} stroke="#ffffff" strokeWidth={0.5} />
        </g>
      ))}
      <circle cx={-22.5} cy={-9.4} r={1.4} fill="#0b0d10" stroke="#5b6470" strokeWidth={0.5} />
      <circle cx={17} cy={-9.4} r={1.2} fill="#3b82f6" stroke="#1e3a8a" strokeWidth={0.3} />
      <rect x={20.6} y={-11.4} width={2.8} height={4} rx={0.6} fill="#111417" />

      <path d="M-31-4H31V31Q31 34 28 34H-28Q-31 34-31 31Z" fill={`url(#${id}front)`} />
      <line x1={-30.5} y1={-4} x2={30.5} y2={-4} stroke="#79828f" strokeWidth={0.5} />
      <rect x={-27.5} y={-1} width={55} height={31.5} rx={1.4} fill="#1d2127" />
      {[-13.5, 13.5].flatMap((x) =>
        [6.6, 22.6].map((y) => (
          <ellipse key={`${x}${y}`} cx={x} cy={y} rx={10.6} ry={7.2} fill={`url(#${id}cone)`} stroke="#9aa3b0" strokeWidth={0.6} />
        )),
      )}
      <rect x={-27.5} y={-1} width={55} height={31.5} rx={1.4} fill={`url(#${id}mesh)`} stroke="#8a94a3" strokeWidth={0.6} />
      {[-1, 1].map((side) => (
        <path key={side} d={`M${side * 31} 28V31Q${side * 31} 34 ${side * 28} 34H${side * 25}Z`} fill="#c9ced6" stroke="#6b7280" strokeWidth={0.3} />
      ))}
    </g>
  );
}
