import { useId } from "react";

/** Subwoofer, about 60 cm wide. Seen from above and slightly in front, facing the audience. */
export default function SubwooferArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262a30" />
          <stop offset="1" stopColor="#59616d" />
        </linearGradient>
        <linearGradient id={`${id}front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#414853" />
          <stop offset="1" stopColor="#14171b" />
        </linearGradient>
        <radialGradient id={`${id}cone`}>
          <stop offset="0" stopColor="#8b95a3" />
          <stop offset="0.3" stopColor="#4b535f" />
          <stop offset="0.33" stopColor="#0b0d10" />
          <stop offset="0.82" stopColor="#535b67" />
          <stop offset="0.9" stopColor="#15181c" />
          <stop offset="1" stopColor="#0b0d10" />
        </radialGradient>
        <pattern id={`${id}mesh`} width={1.8} height={1.8} patternUnits="userSpaceOnUse">
          <circle cx={0.45} cy={0.45} r={0.4} fill="#0b0d10" opacity={0.5} />
          <circle cx={1.35} cy={1.35} r={0.4} fill="#0b0d10" opacity={0.5} />
        </pattern>
      </defs>

      <rect x={-27} y={-27} width={61} height={62} rx={3} fill="#0b1220" opacity={0.26} />
      <path d="M-28-31H28Q30-31 30-29V-6H-30V-29Q-30-31-28-31Z" fill={`url(#${id}top)`} />
      <circle cy={-19} r={3.6} fill="#1a1d22" stroke="#8b95a3" strokeWidth={0.7} />
      <circle cy={-19} r={1.7} fill="#050607" />
      {[-20, 20].map((x) => (
        <rect key={x} x={x - 5} y={-21} width={10} height={3.6} rx={1.8} fill="#0b0d10" stroke="#6b7482" strokeWidth={0.4} />
      ))}
      <path d="M-30-6H30V29Q30 32 27 32H-27Q-30 32-30 29Z" fill={`url(#${id}front)`} />
      <line x1={-29.5} x2={29.5} y1={-6} y2={-6} stroke="#9aa3b0" strokeWidth={0.6} />
      {[-24.4, 18.4].map((x) => (
        <rect key={x} x={x} y={1} width={6} height={24} rx={3} fill="#050607" stroke="#59626f" strokeWidth={0.4} />
      ))}
      <circle cy={13} r={16.4} fill={`url(#${id}cone)`} stroke="#9aa3b0" strokeWidth={0.8} />
      <rect x={-27.4} y={-3.8} width={54.8} height={33.4} rx={1.2} fill={`url(#${id}mesh)`} stroke="#6b7482" strokeWidth={0.5} />
      <circle cx={24.8} cy={27.4} r={0.9} fill="#4ade80" />
    </g>
  );
}
