import { useId } from "react";

/** Vocal mic on a boom stand, from above. The singer stands at the top. The mic is drawn oversized. */
export default function MicrophoneArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}tube`}>
          <stop offset="0" stopColor="#15181c" />
          <stop offset="0.4" stopColor="#727b88" />
          <stop offset="1" stopColor="#101215" />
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
        <pattern
          id={`${id}mesh`}
          width={1.3}
          height={1.3}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <path d="M0 0H1.3M0 0V1.3" stroke="#2c333d" strokeWidth={0.35} />
        </pattern>
      </defs>

      <path
        d="M-3.4-15.5C5-19 13-13 11-3S16 8 21 16S25 32 16 34S6 38 12 44"
        fill="none"
        stroke="#1b1e23"
        strokeWidth={1.3}
        strokeLinecap="round"
      />
      <g transform="translate(0 14)">
        {[30, 150, 270].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <line x1={1} x2={1} y1={1} y2={30} stroke="#0b1220" strokeWidth={3} opacity={0.18} strokeLinecap="round" />
            <rect x={-1.3} y={0} width={2.6} height={28} rx={1.2} fill={`url(#${id}tube)`} />
            <rect x={-2} y={26} width={4} height={6} rx={1.8} fill="#0d0f12" />
          </g>
        ))}
        <circle r={5} fill="#1a1d22" />
        <circle r={3.4} fill="#4a525e" />
      </g>

      <g transform="rotate(-7 0 14)">
        <rect x={0.6} y={-22} width={3} height={52} rx={1.5} fill="#0b1220" opacity={0.2} />
        <rect x={-1.2} y={-20} width={2.4} height={50} rx={1.2} fill={`url(#${id}tube)`} />
        <rect x={-3} y={26} width={6} height={8} rx={2} fill="#1a1d22" />
        <rect x={-3} y={10.5} width={6} height={7} rx={1.6} fill="#2a2f36" />
        <circle cx={5} cy={14} r={2.4} fill="#59626f" stroke="#15181c" strokeWidth={0.6} />

        <path d="M-2.4-16L-4.2-36H4.2L2.4-16Q0-14.4-2.4-16Z" fill={`url(#${id}body)`} />
        <rect x={-3.7} y={-26} width={7.4} height={5} rx={1.2} fill="#0f1114" />
        <rect x={-1} y={-33} width={2} height={4} rx={0.8} fill="#aeb6c1" />
        <circle cy={-41} r={6.8} fill={`url(#${id}ball)`} />
        <circle cy={-41} r={6.8} fill={`url(#${id}mesh)`} />
        <rect x={-6.9} y={-42} width={13.8} height={2.2} rx={0.9} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.35} />
      </g>
    </g>
  );
}
