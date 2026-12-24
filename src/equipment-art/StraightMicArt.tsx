import { useId } from "react";

/** Vocal mic on a straight stand with a round base. The singer stands at the top. The mic is drawn oversized. */
export default function StraightMicArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}base`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#7b8593" />
          <stop offset="0.6" stopColor="#343a43" />
          <stop offset="1" stopColor="#15181c" />
        </radialGradient>
        <linearGradient id={`${id}tube`}>
          <stop offset="0" stopColor="#59626f" />
          <stop offset="0.4" stopColor="#f1f5f9" />
          <stop offset="1" stopColor="#4b5563" />
        </linearGradient>
        <linearGradient id={`${id}body`}>
          <stop offset="0" stopColor="#1c1f24" />
          <stop offset="0.35" stopColor="#6d7581" />
          <stop offset="1" stopColor="#131518" />
        </linearGradient>
        <radialGradient id={`${id}ball`} cx="36%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#b4bcc7" />
          <stop offset="1" stopColor="#4c5562" />
        </radialGradient>
        <pattern id={`${id}mesh`} width={1.3} height={1.3} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0H1.3M0 0V1.3" stroke="#2c333d" strokeWidth={0.35} />
        </pattern>
      </defs>

      <circle cx={2} cy={29} r={15} fill="#0b1220" opacity={0.25} />
      <circle cy={26} r={15} fill={`url(#${id}base)`} />
      <circle cy={26} r={12.6} fill="none" stroke="#9aa3b0" strokeWidth={0.4} opacity={0.7} />
      <path d="M0-12C12-8 8 4 12 12S4 26 12 32S20 38 23 38" fill="none" stroke="#1b1e23" strokeWidth={1.3} strokeLinecap="round" />

      <rect x={1.4} y={-36} width={5} height={62} rx={2.5} fill="#0b1220" opacity={0.18} />
      <rect x={-1.5} y={-14} width={3} height={41} rx={1.5} fill={`url(#${id}tube)`} />
      <circle cy={26} r={3.4} fill="#1a1d22" stroke="#8b95a3" strokeWidth={0.6} />
      <rect x={-2.6} y={4} width={5.2} height={7} rx={1.4} fill="#1a1d22" />
      <path d="M-2.4-12L-4.2-32H4.2L2.4-12Q0-10.4-2.4-12Z" fill={`url(#${id}body)`} />
      <rect x={-3.8} y={-21} width={7.6} height={6} rx={1.3} fill="#0f1114" />
      <rect x={-1} y={-29} width={2} height={4} rx={0.8} fill="#aeb6c1" />
      <circle cy={-37} r={6.8} fill={`url(#${id}ball)`} />
      <circle cy={-37} r={6.8} fill={`url(#${id}mesh)`} />
      <rect x={-6.9} y={-38} width={13.8} height={2.2} rx={0.9} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.35} />
    </g>
  );
}
