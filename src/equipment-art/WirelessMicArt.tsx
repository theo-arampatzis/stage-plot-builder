import { useId } from "react";

/** Handheld wireless mic, from above. Drawn oversized so it stays visible on the stage. */
export default function WirelessMicArt() {
  const id = useId();

  return (
    <g>
      <defs>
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

      <g transform="rotate(38)">
        <g fill="#0b1220" opacity={0.22} transform="translate(2.8 0.4)">
          <circle cy={-19} r={7.4} />
          <path d="M-5.6-14H5.6L3.8 23H-3.8Z" />
        </g>
        <rect x={-1.7} y={21} width={3.4} height={6.4} rx={1.6} fill="#0f1114" />
        <path d="M-5.2-13H5.2L3.7 21Q3.6 23 1.8 23H-1.8Q-3.6 23-3.7 21Z" fill={`url(#${id}body)`} />
        <path d="M-3.9 16.6H3.9L3.76 19.4H-3.76Z" fill="#2dd4bf" />
        <rect x={-2} y={-7.4} width={4} height={6} rx={0.8} fill="#0b1220" stroke="#59626f" strokeWidth={0.35} />
        <path d="M-1-3.2V-2.4M0-4.4V-2.4M1-5.8V-2.4" stroke="#5eead4" strokeWidth={0.7} />
        <rect x={-1.1} y={2} width={2.2} height={4.6} rx={1.1} fill="#0b1220" />
        <rect x={-0.8} y={2.3} width={1.6} height={2} rx={0.8} fill="#cbd2db" />
        <circle cy={9.6} r={0.8} fill="#4ade80" />
        <circle cy={-19} r={7.4} fill={`url(#${id}ball)`} />
        <circle cy={-19} r={7.4} fill={`url(#${id}mesh)`} />
        <rect x={-7.5} y={-19.6} width={15} height={2.4} rx={1} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.35} />
        <path d="M-6-13.4H6" stroke="#0f1114" strokeWidth={1.8} strokeLinecap="round" />
      </g>
    </g>
  );
}
