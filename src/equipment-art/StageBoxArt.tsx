import { useId } from "react";

/** Stage box for mic cables, about 46 cm wide, with the main cable leaving on the right. */
export default function StageBoxArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}panel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#626c7a" />
          <stop offset="1" stopColor="#333943" />
        </linearGradient>
        <linearGradient id={`${id}front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#20242a" />
          <stop offset="1" stopColor="#0c0e10" />
        </linearGradient>
      </defs>

      <path d="M20-2C31-3 27 9 34 11" fill="none" stroke="#0b1220" strokeWidth={4.4} strokeLinecap="round" opacity={0.2} transform="translate(1.4 2)" />
      <path d="M20-2C31-3 27 9 34 11" fill="none" stroke="#1b1e23" strokeWidth={4} strokeLinecap="round" />
      <path d="M20-3C31-4 27.6 8 34 10" fill="none" stroke="#59626f" strokeWidth={0.7} strokeLinecap="round" />
      <rect x={-21} y={-13} width={47} height={32} rx={2.5} fill="#0b1220" opacity={0.26} />
      <rect x={-23} y={-16} width={46} height={32} rx={2.5} fill={`url(#${id}front)`} />
      <rect x={-23} y={-16} width={46} height={27.4} rx={2.5} fill={`url(#${id}panel)`} stroke="#9aa3b0" strokeWidth={0.4} />
      {[-10.6, -3.4, 4.6].flatMap((y, row) =>
        Array.from({ length: 6 }, (_, i) => (
          <g key={`${row},${i}`} transform={`translate(${-17.4 + i * 6.95} ${y})`}>
            <rect x={-2.9} y={-2.9} width={5.8} height={5.8} rx={1} fill="#aeb6c1" stroke="#4b5563" strokeWidth={0.3} />
            <circle r={2.2} fill="#0b0d10" />
            {[90, 210, 330].map((angle) => (
              <circle key={angle} cx={1.1} r={0.42} fill="#e5e7eb" transform={`rotate(${angle})`} />
            ))}
            <rect x={-2} y={3.2} width={4} height={0.7} rx={0.3} fill={row === 2 ? "#f87171" : "#7dd3fc"} />
          </g>
        )),
      )}
      {[-21, 21].flatMap((x) => [-14, 9.4].map((y) => <circle key={`${x},${y}`} cx={x} cy={y} r={0.7} fill="#e5e7eb" />))}
      <rect x={-8} y={12.6} width={16} height={2} rx={1} fill="#050607" stroke="#59626f" strokeWidth={0.3} />
    </g>
  );
}
