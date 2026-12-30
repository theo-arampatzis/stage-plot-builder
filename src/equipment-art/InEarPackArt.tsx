import { useId } from "react";

/** In-ear monitor pack with its earphones, from above. Drawn oversized so it stays visible on the stage. */
export default function InEarPackArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}case`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7a828e" />
          <stop offset="0.35" stopColor="#3b424c" />
          <stop offset="1" stopColor="#15181c" />
        </linearGradient>
        <radialGradient id={`${id}shell`} cx="36%" cy="32%" r="75%">
          <stop offset="0" stopColor="#a5f3fc" />
          <stop offset="0.5" stopColor="#2a9d8f" />
          <stop offset="1" stopColor="#0f4f49" />
        </radialGradient>
        <radialGradient id={`${id}knob`} cx="36%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#8b95a3" />
          <stop offset="1" stopColor="#343a43" />
        </radialGradient>
      </defs>

      <rect x={-17} y={-9} width={22} height={31} rx={3} fill="#0b1220" opacity={0.25} />
      <path d="M-15-10V-23" stroke="#0b0d10" strokeWidth={2.2} strokeLinecap="round" />
      <path d="M-15-12V-15" stroke="#59626f" strokeWidth={3} strokeLinecap="round" />

      <g fill="none" stroke="#15181c" strokeWidth={1.1} strokeLinecap="round">
        <path d="M-2-11C-2-22 9-20 9-11S8 3 13 4S19-1 16-5" />
        <path d="M16-5C13-9 11-12 11.5-17M16-5C19-8 21-9 21.5-13" />
      </g>
      <circle cx={16} cy={-5} r={1.3} fill="#343a43" />

      <rect x={-19} y={-11} width={22} height={31} rx={3} fill={`url(#${id}case)`} stroke="#0b0d10" strokeWidth={0.5} />
      <path d="M-16.4-10.2H0.4" stroke="#ffffff" strokeWidth={0.5} opacity={0.45} strokeLinecap="round" />
      <circle cx={-8.4} cy={-11.4} r={2.6} fill={`url(#${id}knob)`} stroke="#0b0d10" strokeWidth={0.4} />
      <path d="M-8.4-11.4V-13.4" stroke="#0b0d10" strokeWidth={0.6} strokeLinecap="round" />
      <rect x={-3.6} y={-12.8} width={3.2} height={3.4} rx={0.7} fill="#c9ced6" stroke="#343a43" strokeWidth={0.3} />

      <rect x={-15.6} y={-5.6} width={15.2} height={8.4} rx={1.2} fill="#0b2b29" stroke="#8b95a3" strokeWidth={0.45} />
      <path d="M-13.4 0.8V-0.6M-11.2 0.8V-1.6M-9 0.8V-2.6M-6.8 0.8V-3.6" stroke="#5eead4" strokeWidth={1.2} />
      <rect x={-4.8} y={-3.6} width={2.4} height={4.4} rx={0.5} fill="none" stroke="#5eead4" strokeWidth={0.5} />
      <rect x={-4.2} y={-1.8} width={1.2} height={2} fill="#5eead4" />
      <rect x={-15.6} y={6} width={15.2} height={11} rx={1.4} fill="#0b0d10" opacity={0.4} />
      <path d="M-13 9.2H-3M-13 11.5H-3M-13 13.8H-3" stroke="#6b7482" strokeWidth={0.7} strokeLinecap="round" />
      <circle cx={0.8} cy={-8} r={0.8} fill="#4ade80" />

      {[
        { x: 10.5, y: -20, turn: -24 },
        { x: 22, y: -16, turn: 28 },
      ].map(({ x, y, turn }) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${turn})`}>
          <ellipse cx={1.2} cy={1.2} rx={3.6} ry={4.4} fill="#0b1220" opacity={0.25} />
          <rect x={-1.6} y={-7.4} width={3.2} height={4.6} rx={1.5} fill="#e9e2d3" stroke="#7d7566" strokeWidth={0.35} />
          <ellipse rx={3.6} ry={4.4} fill={`url(#${id}shell)`} stroke="#0b2b29" strokeWidth={0.4} />
          <ellipse cx={-1.2} cy={-1.7} rx={0.9} ry={1.3} fill="#ffffff" opacity={0.75} />
        </g>
      ))}
    </g>
  );
}
