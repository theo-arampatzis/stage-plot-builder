import { useId } from "react";

const pedals = [
  { x: -23.5, y: -7.5, color: "#2a9d8f", knobs: 3 },
  { x: -12.5, y: -7.5, color: "#d99d38", knobs: 2 },
  { x: -1.5, y: -7.5, color: "#e9e2d3", knobs: 3 },
  { x: -23.5, y: 8, color: "#b3392b", knobs: 2 },
  { x: -12.5, y: 8, color: "#3c7ea8", knobs: 3 },
  { x: -1.5, y: 8, color: "#6b4a8c", knobs: 1 },
];

/** Guitar pedals on a board, from above, about 65 cm wide. The player stands at the top. */
export default function PedalboardArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}board`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a515c" />
          <stop offset="1" stopColor="#1b1e23" />
        </linearGradient>
        <linearGradient id={`${id}shine`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0.45} />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="1" stopColor="#000000" stopOpacity={0.3} />
        </linearGradient>
        <radialGradient id={`${id}switch`} cx="36%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#b4bcc7" />
          <stop offset="1" stopColor="#4c5562" />
        </radialGradient>
        <linearGradient id={`${id}treadle`}>
          <stop offset="0" stopColor="#23272e" />
          <stop offset="0.45" stopColor="#59626f" />
          <stop offset="1" stopColor="#15181c" />
        </linearGradient>
      </defs>

      <path d="M22 16C22 23 31 18 37 22" fill="none" stroke="#1b1e23" strokeWidth={1.5} strokeLinecap="round" />
      <rect x={-30} y={-16} width={64} height={36} rx={3} fill="#0b1220" opacity={0.25} />
      <rect x={-32} y={-18} width={64} height={36} rx={3} fill={`url(#${id}board)`} stroke="#0b0d10" strokeWidth={0.6} />
      <path d="M-29.5-17H29.5" stroke="#a7b0bc" strokeWidth={0.5} strokeLinecap="round" />
      {[-15.6, -0.9, 13.8].map((y) => (
        <rect key={y} x={-30} y={y} width={60} height={2.2} rx={1.1} fill="#0b0d10" opacity={0.65} />
      ))}

      <g fill="none" strokeLinecap="round">
        <path
          d="M-17.8 0Q-18-1-18.2 0M-19-2.5Q-18 1.8-17-2.5M-8-2.5Q-7 1.8-6-2.5M3-2.5C4 2 7 0 8-3M-19 13Q-18 17.4-17 13M-8 13Q-7 17.4-6 13M3.4 12C5.6 15 6 4 9 2"
          stroke="#0b0d10"
          strokeWidth={1.8}
        />
        <path
          d="M-19-2.5Q-18 1.8-17-2.5M-8-2.5Q-7 1.8-6-2.5M3-2.5C4 2 7 0 8-3M-19 13Q-18 17.4-17 13M-8 13Q-7 17.4-6 13M3.4 12C5.6 15 6 4 9 2"
          stroke="#e2571e"
          strokeWidth={1}
        />
      </g>

      {pedals.map(({ x, y, color, knobs }) => (
        <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
          <rect x={-3.8} y={-5.8} width={9.4} height={13} rx={1.2} fill="#000000" opacity={0.4} />
          <rect x={-4.6} y={-6.6} width={9.2} height={13} rx={1.2} fill={color} />
          <rect x={-4.6} y={-6.6} width={9.2} height={13} rx={1.2} fill={`url(#${id}shine)`} stroke="#0b1220" strokeWidth={0.4} />
          <circle cy={-3.6} r={1.9} fill="#15181c" opacity={0.55} />
          <circle cy={-3.6} r={1.55} fill={`url(#${id}switch)`} stroke="#343a43" strokeWidth={0.25} />
          <circle cy={-0.6} r={0.75} fill={x === -12.5 ? "#4ade80" : "#ef4444"} stroke="#0b1220" strokeWidth={0.25} />
          {Array.from({ length: knobs }, (_, index) => (index - (knobs - 1) / 2) * 2.8).map((knob) => (
            <g key={knob} transform={`translate(${knob} 3.4)`}>
              <circle r={1.2} fill="#15181c" stroke="#aeb6c1" strokeWidth={0.25} />
              <path d="M0 0L0.6 0.8" stroke="#ffffff" strokeWidth={0.4} strokeLinecap="round" />
            </g>
          ))}
        </g>
      ))}

      <g transform="translate(18.5 0)">
        <rect x={-8.6} y={-13} width={20.4} height={29.6} rx={2} fill="#000000" opacity={0.4} />
        <rect x={-10} y={-14.6} width={20} height={29.6} rx={2} fill="#7a828e" stroke="#0b1220" strokeWidth={0.4} />
        <rect x={-10} y={-14.6} width={20} height={29.6} rx={2} fill={`url(#${id}shine)`} />
        <path
          d="M-6.4-11Q-6.4-13-4.4-13H4.4Q6.4-13 6.4-11L7.4 11Q7.4 13.2 5.2 13.2H-5.2Q-7.4 13.2-7.4 11Z"
          fill={`url(#${id}treadle)`}
          stroke="#0b0d10"
          strokeWidth={0.5}
        />
        {[-10, -7.6, -5.2, -2.8, -0.4, 2, 4.4, 6.8, 9.2].map((y) => (
          <path key={y} d={`M-4.8 ${y}H4.8`} stroke="#0b0d10" strokeWidth={1.1} strokeLinecap="round" />
        ))}
        <path d="M-5.4 11.4H5.4" stroke="#c9ced6" strokeWidth={0.6} strokeLinecap="round" />
      </g>
    </g>
  );
}
