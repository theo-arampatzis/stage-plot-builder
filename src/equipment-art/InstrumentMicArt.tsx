import { useId } from "react";

/** Instrument mic on a short stand, from above, pointing at an amp or drum at the top. Drawn oversized. */
export default function InstrumentMicArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}base`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#6b7482" />
          <stop offset="0.6" stopColor="#2c3138" />
          <stop offset="1" stopColor="#121418" />
        </radialGradient>
        <linearGradient id={`${id}tube`}>
          <stop offset="0" stopColor="#15181c" />
          <stop offset="0.4" stopColor="#8b95a3" />
          <stop offset="1" stopColor="#101215" />
        </linearGradient>
        <linearGradient id={`${id}body`}>
          <stop offset="0" stopColor="#24282e" />
          <stop offset="0.35" stopColor="#7b8593" />
          <stop offset="1" stopColor="#181b1f" />
        </linearGradient>
      </defs>

      <circle cx={1.6} cy={14.6} r={11.6} fill="#0b1220" opacity={0.25} />
      <circle cy={12} r={11.5} fill={`url(#${id}base)`} />
      <circle cy={12} r={9.4} fill="none" stroke="#8a94a3" strokeWidth={0.4} opacity={0.7} />
      <path d="M-3.6 1.6C-9 7-5 13-10 17S-13 25-18 25" fill="none" stroke="#1b1e23" strokeWidth={1.4} strokeLinecap="round" />
      <path d="M-3.6 1.6C-9 7-5 13-10 17S-13 25-18 25" fill="none" stroke="#69727f" strokeWidth={0.35} strokeLinecap="round" />

      <g transform="rotate(12 0 12)">
        <rect x={0.4} y={-27} width={7} height={40} rx={3} fill="#0b1220" opacity={0.2} />
        <rect x={-1.4} y={-6} width={2.8} height={22} rx={1.4} fill={`url(#${id}tube)`} />
        <circle cy={12} r={3.2} fill="#1a1d22" stroke="#6b7482" strokeWidth={0.6} />
        <rect x={-2} y={-1.4} width={4} height={5} rx={0.8} fill="#aeb6c1" stroke="#4b5563" strokeWidth={0.3} />
        <path d="M-2.4-1L-3.4-19H3.4L2.4-1Z" fill={`url(#${id}body)`} />
        <rect x={-4} y={-11} width={8} height={5.4} rx={1.3} fill="#0f1114" />
        <circle cx={4.8} cy={-8.4} r={1.7} fill="#59626f" stroke="#15181c" strokeWidth={0.5} />
        <rect x={-3.6} y={-20.4} width={7.2} height={2} rx={0.6} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.3} />
        <path d="M-3.4-20.4V-27Q-3.4-29.4 0-29.4T3.4-27V-20.4Z" fill="#2a2f36" stroke="#0b0d10" strokeWidth={0.4} />
        <path d="M-2.2-21.4V-27M-0.75-21.4V-28M0.75-21.4V-28M2.2-21.4V-27" stroke="#9aa3b0" strokeWidth={0.6} strokeLinecap="round" />
      </g>
    </g>
  );
}
