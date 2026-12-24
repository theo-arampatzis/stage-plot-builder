import { useId } from "react";

/** Power strip from above, about 50 cm wide. */
export default function PowerStripArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}case`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a515c" />
          <stop offset="0.5" stopColor="#2b3037" />
          <stop offset="1" stopColor="#15181c" />
        </linearGradient>
        <radialGradient id={`${id}socket`} cx="50%" cy="60%" r="60%">
          <stop offset="0" stopColor="#262b32" />
          <stop offset="1" stopColor="#08090b" />
        </radialGradient>
      </defs>

      <path d="M-24 0C-33 0-29-9-34-11S-41-5-38-1" fill="none" stroke="#e2571e" strokeWidth={1.9} strokeLinecap="round" />
      <rect x={-24} y={-4.5} width={51} height={13} rx={3} fill="#0b1220" opacity={0.25} />
      <rect x={-27} y={-1.8} width={4} height={3.6} rx={1} fill="#111417" />
      <rect x={-25} y={-7} width={50} height={14} rx={3} fill={`url(#${id}case)`} />
      <rect x={-24} y={-6.2} width={48} height={1.2} rx={0.6} fill="#ffffff" opacity={0.18} />
      <rect x={-22.5} y={-3.6} width={5} height={7.2} rx={1} fill="#7f1d1d" />
      <rect x={-22} y={-3.1} width={4} height={3.4} rx={0.7} fill="#ef4444" />
      <rect x={-20.2} y={-2.3} width={0.5} height={1.8} fill="#ffffff" />
      {[-10.5, -1, 8.5, 18].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <circle r={4.4} fill={`url(#${id}socket)`} stroke="#6b7482" strokeWidth={0.5} />
          <circle cx={-1.5} r={0.65} fill="#000000" stroke="#8a94a3" strokeWidth={0.25} />
          <circle cx={1.5} r={0.65} fill="#000000" stroke="#8a94a3" strokeWidth={0.25} />
          <rect x={-0.7} y={-4.2} width={1.4} height={1.1} fill="#cbd2db" />
          <rect x={-0.7} y={3.1} width={1.4} height={1.1} fill="#cbd2db" />
        </g>
      ))}
    </g>
  );
}
