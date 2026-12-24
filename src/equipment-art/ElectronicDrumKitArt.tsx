import { useId } from "react";

type PadProps = { id: string; x: number; y: number; r: number };

function DrumPad({ id, x, y, r }: PadProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={1.4} cy={2.4} r={r + 0.6} fill="#0b1220" opacity={0.28} />
      <circle r={r} fill="#15181d" />
      <circle r={r - 0.9} fill="none" stroke="#5b6470" strokeWidth={0.6} />
      <circle r={r - 2.6} fill={`url(#${id}mesh)`} stroke="#8b93a0" strokeWidth={0.4} />
      <circle r={r - 2.6} fill={`url(#${id}weave)`} />
      <circle r={r * 0.3} fill="none" stroke="#94a3b8" strokeWidth={0.5} />
    </g>
  );
}

function CymbalPad({ id, x, y, r, turn }: PadProps & { turn: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={1.5} cy={2.8} r={r} fill="#0b1220" opacity={0.26} />
      <circle r={r} fill={`url(#${id}rubber)`} stroke="#0b0d10" strokeWidth={0.5} />
      {[0.88, 0.74, 0.6, 0.46].map((size) => (
        <circle key={size} r={r * size} fill="none" stroke="#7b8593" strokeWidth={0.3} opacity={0.6} />
      ))}
      <path
        d={`M${-r * 0.87} ${r * 0.5}A${r} ${r} 0 0 0 ${r * 0.87} ${r * 0.5}`}
        transform={`rotate(${turn}) scale(0.94)`}
        fill="none"
        stroke="#2dd4bf"
        strokeWidth={1.1}
      />
      <circle r={r * 0.24} fill="#59626f" stroke="#15181c" strokeWidth={0.4} />
      <circle r={1.8} fill="#dfe4ea" />
    </g>
  );
}

/** Electronic drum kit from above, about 140 cm wide. The drummer sits at the top, facing the audience. */
export default function ElectronicDrumKitArt() {
  const id = useId();
  const rack = "M-58-8L-44 21H46";

  return (
    <g>
      <defs>
        <radialGradient id={`${id}mesh`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#cbd2db" />
        </radialGradient>
        <radialGradient id={`${id}rubber`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#5a636f" />
          <stop offset="1" stopColor="#1f242a" />
        </radialGradient>
        <radialGradient id={`${id}seat`} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#535b67" />
          <stop offset="1" stopColor="#16191e" />
        </radialGradient>
        <pattern id={`${id}weave`} width={1.4} height={1.4} patternUnits="userSpaceOnUse">
          <path d="M0 0H1.4M0 0V1.4" stroke="#94a3b8" strokeWidth={0.2} />
        </pattern>
      </defs>

      <path d={rack} transform="translate(1.5 3)" fill="none" stroke="#0b1220" strokeWidth={5} strokeLinejoin="round" opacity={0.2} />
      {[-1, 1].map((side) => (
        <g key={side}>
          <path d={`M${side * 44} 10V38`} stroke="#3a414b" strokeWidth={3.4} strokeLinecap="round" />
          <rect x={side * 44 - 2.6} y={35} width={5.2} height={6} rx={2} fill="#0d0f12" />
        </g>
      ))}
      <path
        d="M-58-8L-52-6M-30 21V-14M34 21V-14M-14 21V8M14 21V8M-34 21L-38 32M34 21L40 30"
        stroke="#59626f"
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <path d={rack} fill="none" stroke="#2a2f36" strokeWidth={4.6} strokeLinecap="round" strokeLinejoin="round" />
      <path d={rack} transform="translate(-0.4 -0.8)" fill="none" stroke="#7b8593" strokeWidth={1} strokeLinejoin="round" />
      {[-44, -28, 28, 44].map((x) => (
        <rect key={x} x={x - 3} y={17.8} width={6} height={6.4} rx={1.2} fill="#15181c" stroke="#59626f" strokeWidth={0.4} />
      ))}

      <rect x={-6.4} y={-16} width={14.6} height={16} rx={2} fill="#0b1220" opacity={0.25} />
      <rect x={-7} y={-7} width={14} height={6} rx={2} fill="#15181c" />
      <rect x={-3.2} y={-21} width={6.4} height={15} rx={1.4} fill="#9aa3b0" stroke="#4b5563" strokeWidth={0.4} />
      <path d="M-1.6-18.6H1.6M-1.6-16H1.6M-1.6-13.4H1.6M-1.6-10.8H1.6" stroke="#4b5563" strokeWidth={0.8} strokeLinecap="round" />

      <circle cx={1.4} cy={-44} r={15.4} fill="#0b1220" opacity={0.25} />
      <circle cy={-46} r={15} fill={`url(#${id}seat)`} />
      <circle cy={-46} r={12.6} fill="none" stroke="#7a8492" strokeWidth={0.5} strokeDasharray="1.4 1" />

      <DrumPad id={id} x={-29} y={-16} r={15} />
      <DrumPad id={id} x={-14.5} y={8} r={12.5} />
      <DrumPad id={id} x={14.5} y={8} r={12.5} />
      <DrumPad id={id} x={31} y={-16} r={15} />
      <CymbalPad id={id} x={-54} y={-6} r={15} turn={-60} />
      <CymbalPad id={id} x={-37} y={34} r={16} turn={-15} />
      <CymbalPad id={id} x={42} y={32} r={19} turn={15} />

      <rect x={-12} y={24} width={27} height={18} rx={2} fill="#0b1220" opacity={0.28} />
      <rect x={-13} y={22} width={26} height={18} rx={2} fill="#22272e" stroke="#7b8593" strokeWidth={0.5} />
      <rect x={-10.6} y={24.4} width={12.6} height={7.6} rx={0.8} fill="#0f766e" stroke="#0b0d10" strokeWidth={0.4} />
      <path d="M-9 30V28.4M-7.2 30V26.4M-5.4 30V27.6M-3.6 30V25.8M-1.8 30V28M0 30V27" stroke="#99f6e4" strokeWidth={0.9} />
      <circle cx={7.6} cy={28.2} r={3} fill="#0d0f12" stroke="#9aa3b0" strokeWidth={0.5} />
      <line x1={7.6} x2={9} y1={28.2} y2={26.4} stroke="#ffffff" strokeWidth={0.6} />
      {[-10.4, -6.2, -2, 2.2, 6.4].map((x, i) => (
        <rect key={x} x={x} y={34.6} width={3.2} height={2.8} rx={0.6} fill={i === 0 ? "#f87171" : "#aeb6c1"} />
      ))}
    </g>
  );
}
