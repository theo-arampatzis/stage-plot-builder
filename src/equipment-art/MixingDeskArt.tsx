import { useId } from "react";

const channels = Array.from({ length: 12 }, (_, i) => ({ x: -36 + i * 4.8, level: [6, 9, 4, 11, 7, 8, 3, 10, 6, 5, 9, 7][i] }));
const colors = ["#38bdf8", "#a3e635", "#fbbf24", "#fb7185"];

/** Mixing desk from above, about 88 cm wide. The engineer stands at the top, next to the faders. */
export default function MixingDeskArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}panel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#59626f" />
          <stop offset="1" stopColor="#333943" />
        </linearGradient>
        <linearGradient id={`${id}rim`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#30353d" />
          <stop offset="1" stopColor="#0d0f12" />
        </linearGradient>
        <linearGradient id={`${id}screen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#155e75" />
          <stop offset="1" stopColor="#0b2a3a" />
        </linearGradient>
      </defs>

      <rect x={-41} y={-24} width={88} height={55} rx={4} fill="#0b1220" opacity={0.26} />
      <rect x={-44} y={-28} width={88} height={56} rx={4} fill={`url(#${id}rim)`} />
      <rect x={-41} y={-25.5} width={82} height={46} rx={2} fill={`url(#${id}panel)`} stroke="#8a94a3" strokeWidth={0.4} />

      {channels.map(({ x, level }, i) => (
        <g key={x}>
          <rect x={x - 0.5} y={-22} width={1} height={17} rx={0.5} fill="#0b0d10" />
          <path d={`M${x - 1.6}-20H${x - 0.9}M${x - 1.6}-16H${x - 0.9}M${x - 1.6}-12H${x - 0.9}M${x - 1.6}-8H${x - 0.9}`} stroke="#cbd5e1" strokeWidth={0.25} />
          <rect x={x - 1.6} y={level - 24} width={3.2} height={4.6} rx={0.7} fill="#f1f5f9" stroke="#1f2937" strokeWidth={0.3} />
          <line x1={x - 1.6} x2={x + 1.6} y1={level - 21.7} y2={level - 21.7} stroke="#1f2937" strokeWidth={0.5} />
          <rect x={x - 1.4} y={-3} width={2.8} height={2} rx={0.5} fill={colors[Math.floor(i / 3)]} />
          {[2.4, 7, 11.6].map((y, row) => (
            <g key={y} transform={`translate(${x} ${y}) rotate(${((i * 47 + row * 80) % 240) - 120})`}>
              <circle r={1.7} fill="#111417" stroke="#8b95a3" strokeWidth={0.25} />
              <line y1={-0.3} y2={-1.5} stroke={row === 0 ? "#fbbf24" : "#ffffff"} strokeWidth={0.45} />
            </g>
          ))}
          <circle cx={x} cy={16.6} r={1.3} fill="#0b0d10" stroke="#aeb6c1" strokeWidth={0.4} />
        </g>
      ))}

      <line x1={20.2} x2={20.2} y1={-24} y2={19} stroke="#1f242b" strokeWidth={0.6} />
      {[24.6, 29.6].map((x, i) => (
        <g key={x}>
          <rect x={x - 0.5} y={-22} width={1} height={17} rx={0.5} fill="#0b0d10" />
          <rect x={x - 1.8} y={-15 - i} width={3.6} height={5} rx={0.7} fill="#ef4444" stroke="#450a0a" strokeWidth={0.3} />
          <line x1={x - 1.8} x2={x + 1.8} y1={-12.5 - i} y2={-12.5 - i} stroke="#ffffff" strokeWidth={0.5} />
        </g>
      ))}
      {[-20.4, -16, -11.6, -7.2].flatMap((y, row) =>
        [34.2, 37.4].map((x, column) => (
          <rect key={`${x},${y}`} x={x - 1.2} y={y - 1.2} width={2.4} height={2.4} rx={0.5} fill={(row + column) % 3 ? "#aeb6c1" : "#4ade80"} />
        )),
      )}
      <rect x={22} y={-1.6} width={17.4} height={13} rx={1} fill={`url(#${id}screen)`} stroke="#0b0d10" strokeWidth={0.6} />
      <path d="M23.6 7.6C26 7.6 26 2.4 28.6 2.4S31 6 33 6S35.6 3.6 38 3.6" fill="none" stroke="#67e8f9" strokeWidth={0.7} />
      <path d="M23.6 9.6H38" stroke="#67e8f9" strokeWidth={0.3} opacity={0.6} />
      {[24, 28.4, 32.8, 37.2].map((x) => (
        <circle key={x} cx={x} cy={15.6} r={1.6} fill="#111417" stroke="#8b95a3" strokeWidth={0.3} />
      ))}
      <line x1={-42} x2={42} y1={22.4} y2={22.4} stroke="#6b7482" strokeWidth={0.4} />
      {[-32, -22, -12, 12, 22, 32].map((x) => (
        <rect key={x} x={x - 3} y={24} width={6} height={1.8} rx={0.9} fill="#050607" />
      ))}
    </g>
  );
}
