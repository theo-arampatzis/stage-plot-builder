import { useId } from "react";

/** DI box from above. Drawn at about twice its real size so it stays visible on the stage. */
export default function DiBoxArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f8fd6" />
          <stop offset="1" stopColor="#1d4f91" />
        </linearGradient>
        <linearGradient id={`${id}front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a4279" />
          <stop offset="1" stopColor="#0e274a" />
        </linearGradient>
      </defs>

      <path d="M-5-13C-5-19-13-16-13-22M6-13C6-18 13-17 14-22" fill="none" stroke="#1b1e23" strokeWidth={1.7} strokeLinecap="round" />
      <rect x={-7} y={-14} width={4} height={5} rx={0.8} fill="#c9ced6" stroke="#4b5563" strokeWidth={0.3} />
      <rect x={4} y={-14} width={4} height={5} rx={0.8} fill="#c9ced6" stroke="#4b5563" strokeWidth={0.3} />

      <rect x={-13} y={-8} width={29} height={22} rx={2} fill="#0b1220" opacity={0.25} />
      <rect x={-14} y={-10} width={28} height={15} rx={1.6} fill={`url(#${id}top)`} />
      <path d="M-14 4H14V10Q14 12 12 12H-12Q-14 12-14 10Z" fill={`url(#${id}front)`} />
      <line x1={-13.7} y1={4} x2={13.7} y2={4} stroke="#8dbbed" strokeWidth={0.5} />
      {[-1, 1].map((side) => (
        <g key={side} fill="#dbe7f5" stroke="#0e274a" strokeWidth={0.25}>
          <circle cx={side * 12} cy={-8} r={0.8} />
          <circle cx={side * 12} cy={2} r={0.8} />
        </g>
      ))}
      <path
        d="M-6-7V1H-3.4Q0.4 1 0.4-3T-3.4-7ZM4.6-7V1"
        fill="none"
        stroke="#ffffff"
        strokeWidth={1.8}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx={-7.5} cy={8} r={2.7} fill="#c9ced6" stroke="#0b1220" strokeWidth={0.4} />
      <circle cx={-7.5} cy={8} r={1.8} fill="#15181c" />
      {[0, 120, 240].map((angle) => (
        <circle key={angle} cx={-7.5} cy={7.1} r={0.35} fill="#e5e7eb" transform={`rotate(${angle} -7.5 8)`} />
      ))}
      <rect x={-1.5} y={6.4} width={5} height={3} rx={0.6} fill="#0b1220" />
      <rect x={-1} y={6.8} width={2} height={2.2} rx={0.4} fill="#f8fafc" />
      <circle cx={8.5} cy={8} r={1.2} fill="#facc15" />
    </g>
  );
}
