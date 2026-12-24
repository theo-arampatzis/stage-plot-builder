import { useId } from "react";

/** Guitar head on a 4-speaker cabinet, about 74 cm wide. Seen from above and slightly in front. */
export default function GuitarStackArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#56131d" />
          <stop offset="1" stopColor="#8f2a38" />
        </linearGradient>
        <linearGradient id={`${id}front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a1f2c" />
          <stop offset="1" stopColor="#360a11" />
        </linearGradient>
        <linearGradient id={`${id}panel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8fafc" />
          <stop offset="1" stopColor="#aeb6c1" />
        </linearGradient>
        <linearGradient id={`${id}cloth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0e6cf" />
          <stop offset="1" stopColor="#b9a883" />
        </linearGradient>
        <radialGradient id={`${id}cone`}>
          <stop offset="0" stopColor="#3a2f1e" stopOpacity="0.55" />
          <stop offset="0.8" stopColor="#3a2f1e" stopOpacity="0.36" />
          <stop offset="1" stopColor="#3a2f1e" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}weave`} width={1.8} height={1.8} patternUnits="userSpaceOnUse">
          <path d="M0 0H1.8M0 0V1.8" stroke="#7d6b47" strokeWidth={0.28} opacity={0.7} />
        </pattern>
      </defs>

      <rect x={-34} y={-32} width={74} height={74} rx={3} fill="#0b1220" opacity={0.25} />
      <rect x={-37} y={-24} width={74} height={24} rx={2.5} fill={`url(#${id}top)`} />
      <rect x={-34} y={-38} width={68} height={22} rx={2.5} fill={`url(#${id}top)`} />
      <path d="M-13-29C-13-33 13-33 13-29" fill="none" stroke="#15080a" strokeWidth={3.8} strokeLinecap="round" />
      <path d="M-12-29.8C-10-32.4 10-32.4 12-29.8" fill="none" stroke="#6b7482" strokeWidth={0.8} strokeLinecap="round" />
      {[-15.6, 11.4].map((x) => (
        <rect key={x} x={x} y={-31} width={4.2} height={3.8} rx={0.9} fill="#dfe4ea" stroke="#6b7280" strokeWidth={0.3} />
      ))}

      <path d="M-34-20H34V-3H-34Z" fill={`url(#${id}front)`} />
      <rect x={-31} y={-18.4} width={62} height={5} rx={0.8} fill={`url(#${id}cloth)`} />
      <rect x={-31} y={-18.4} width={62} height={5} rx={0.8} fill={`url(#${id}weave)`} />
      <rect x={-31} y={-12.4} width={62} height={7.6} rx={0.8} fill={`url(#${id}panel)`} stroke="#59626f" strokeWidth={0.3} />
      {[-19, -13, -7, -1, 5, 11].map((x, i) => (
        <g key={x} transform={`translate(${x} -8.6) rotate(${i * 41 - 100})`}>
          <circle r={2.3} fill="#15171b" />
          <circle r={1.4} fill="#4b535f" />
          <line y1={-0.5} y2={-2.1} stroke="#ffffff" strokeWidth={0.5} />
        </g>
      ))}
      {[-27.6, -24.2].map((x) => (
        <circle key={x} cx={x} cy={-8.6} r={1.2} fill="#0d0e10" stroke="#59626f" strokeWidth={0.5} />
      ))}
      <circle cx={18} cy={-8.6} r={1.5} fill="#f59e0b" stroke="#78350f" strokeWidth={0.4} />
      {[22.6, 26.6].map((x) => (
        <rect key={x} x={x} y={-10.6} width={2.4} height={4} rx={0.6} fill="#15171b" />
      ))}

      <path d="M-37 0H37V35Q37 38 34 38H-34Q-37 38-37 35Z" fill={`url(#${id}front)`} />
      <line x1={-36.5} x2={36.5} y1={0} y2={0} stroke="#c96a78" strokeWidth={0.5} />
      <rect x={-33} y={3.4} width={66} height={31} rx={1.6} fill={`url(#${id}cloth)`} />
      {[-15.5, 15.5].flatMap((x) =>
        [11, 26.8].map((y) => <ellipse key={`${x},${y}`} cx={x} cy={y} rx={12.6} ry={7.2} fill={`url(#${id}cone)`} />),
      )}
      <rect x={-33} y={3.4} width={66} height={31} rx={1.6} fill={`url(#${id}weave)`} stroke="#fdf8ea" strokeWidth={0.8} />
      {[-1, 1].map((side) => (
        <path key={side} d={`M${side * 37} 32V35Q${side * 37} 38 ${side * 34} 38H${side * 31}Z`} fill="#dfe4ea" stroke="#6b7280" strokeWidth={0.3} />
      ))}
    </g>
  );
}
