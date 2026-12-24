import { useId } from "react";

/** Main speaker on a tripod, about 42 cm wide. Seen from above and slightly in front, facing the audience. */
export default function MainSpeakerArt() {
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
        <linearGradient id={`${id}horn`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050607" />
          <stop offset="1" stopColor="#4b535f" />
        </linearGradient>
        <radialGradient id={`${id}cone`}>
          <stop offset="0" stopColor="#8b95a3" />
          <stop offset="0.26" stopColor="#4b535f" />
          <stop offset="0.3" stopColor="#0b0d10" />
          <stop offset="0.8" stopColor="#4b535f" />
          <stop offset="1" stopColor="#0b0d10" />
        </radialGradient>
        <pattern id={`${id}mesh`} width={1.8} height={1.8} patternUnits="userSpaceOnUse">
          <circle cx={0.45} cy={0.45} r={0.4} fill="#0b0d10" opacity={0.55} />
          <circle cx={1.35} cy={1.35} r={0.4} fill="#0b0d10" opacity={0.55} />
        </pattern>
      </defs>

      {[0, 122, 238].map((angle) => (
        <g key={angle} transform={`translate(0 2) rotate(${angle})`}>
          <line x1={1.4} x2={1.4} y1={0} y2={-37} stroke="#0b1220" strokeWidth={3.4} strokeLinecap="round" opacity={0.2} />
          <line y2={-37} stroke="#2a2f36" strokeWidth={3.2} strokeLinecap="round" />
          <line x1={-0.5} x2={-0.5} y2={-36} stroke="#8b95a3" strokeWidth={0.8} />
          <rect x={-2.4} y={-40} width={4.8} height={6} rx={2} fill="#0d0f12" />
        </g>
      ))}

      <path d="M-11-24H17L25-6V37H-17V-6Z" fill="#0b1220" opacity={0.28} />
      <path d="M-12.5-28H12.5L21-9H-21Z" fill={`url(#${id}top)`} stroke="#15181c" strokeWidth={0.5} strokeLinejoin="round" />
      <path d="M-7-21H7" stroke="#0b0d10" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M-6-21.6H6" stroke="#6b7482" strokeWidth={0.6} strokeLinecap="round" />
      <path d="M-21-9H21V31Q21 34 18 34H-18Q-21 34-21 31Z" fill={`url(#${id}front)`} />
      <line x1={-21} x2={21} y1={-9} y2={-9} stroke="#9aa3b0" strokeWidth={0.6} />
      <path d="M-14-5.4H14L11 4.4H-11Z" fill={`url(#${id}horn)`} stroke="#8a94a3" strokeWidth={0.5} strokeLinejoin="round" />
      <rect x={-4} y={-2.4} width={8} height={3.4} rx={0.8} fill="#050607" />
      <ellipse cy={18.4} rx={14.6} ry={12} fill={`url(#${id}cone)`} stroke="#9aa3b0" strokeWidth={0.7} />
      <path d="M-18.6-7H18.6V31.6H-18.6Z" fill={`url(#${id}mesh)`} stroke="#6b7482" strokeWidth={0.5} />
      <circle cx={16.4} cy={29.4} r={0.9} fill="#4ade80" />
    </g>
  );
}
