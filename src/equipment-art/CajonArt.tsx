import { useId } from "react";

/** Cajón, about 32 cm wide. The player sits on the top. The sound hole is drawn on the visible side. */
export default function CajonArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c98d50" />
          <stop offset="1" stopColor="#e9bd83" />
        </linearGradient>
        <linearGradient id={`${id}front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a4582a" />
          <stop offset="1" stopColor="#6d3214" />
        </linearGradient>
        <radialGradient id={`${id}hole`} cx="50%" cy="35%" r="65%">
          <stop offset="0" stopColor="#050403" />
          <stop offset="1" stopColor="#2a140a" />
        </radialGradient>
      </defs>

      <rect x={-14} y={-20} width={33} height={47} rx={2} fill="#0b1220" opacity={0.25} />
      <path d="M-14.5-24H14.5Q16-24 16-22.5V0H-16V-22.5Q-16-24-14.5-24Z" fill={`url(#${id}top)`} />
      <g fill="none" stroke="#99602c" strokeWidth={0.4} opacity={0.55}>
        <path d="M-16-20C-6-21 4-18.6 16-20M-16-16.6C-4-15 6-18 16-16.4M-16-12.6C-6-14 2-11 16-12.8M-16-8.4C-8-7 6-10 16-8.6M-16-4.4C-4-5.6 6-3 16-4.6" />
        <path d="M-6-13.6Q0-16.6 6-13.8Q0-11-6-13.6M-3-13.6Q0-15 3-13.7Q0-12.4-3-13.6" />
      </g>
      <path d="M-16 0H16V22.5Q16 24 14.5 24H-14.5Q-16 24-16 22.5Z" fill={`url(#${id}front)`} />
      <path
        d="M-12 0C-13 8-11 16-12 24M-8 0C-7 8-9 16-8 24M-3.6 0C-4.6 4-3 5-3.6 6M4 0C3 3 5 4 4 6M8.4 0C9.4 8 7.4 16 8.4 24M12.4 0C11.4 8 13.4 16 12.4 24M-3 18C-4 20-3 22-3.4 24M3 18C4 20 3 22 3.6 24"
        fill="none"
        stroke="#47200c"
        strokeWidth={0.45}
        opacity={0.6}
      />
      <line x1={-16} x2={16} y1={0} y2={0} stroke="#fbdcae" strokeWidth={0.8} />
      <ellipse cy={12} rx={6.6} ry={6.1} fill={`url(#${id}hole)`} stroke="#d99b5f" strokeWidth={0.8} />
      {[-14, 14].flatMap((x) => [2.6, 12, 21.4].map((y) => ({ x, y }))).map(({ x, y }) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r={0.75} fill="#e5e7eb" stroke="#3b1a0a" strokeWidth={0.25} />
      ))}
      {[-7, 7].map((x) => (
        <circle key={x} cx={x} cy={2.6} r={0.75} fill="#e5e7eb" stroke="#3b1a0a" strokeWidth={0.25} />
      ))}
    </g>
  );
}
