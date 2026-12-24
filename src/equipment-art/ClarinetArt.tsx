import { useId } from "react";

const tube = "M-2.1-25H2.1L2.5 20C2.8 25 4.4 28.6 6.8 31.4H-6.8C-4.4 28.6-2.8 25-2.5 20Z";

/** Clarinet on a stand. Drawn slightly larger than life. */
export default function ClarinetArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}wood`}>
          <stop offset="0" stopColor="#0f1114" />
          <stop offset="0.32" stopColor="#626b78" />
          <stop offset="0.6" stopColor="#23272e" />
          <stop offset="1" stopColor="#0b0d10" />
        </linearGradient>
        <linearGradient id={`${id}silver`}>
          <stop offset="0" stopColor="#8b95a3" />
          <stop offset="0.4" stopColor="#ffffff" />
          <stop offset="1" stopColor="#8b95a3" />
        </linearGradient>
      </defs>

      <path d="M0 32L-13 40M0 32L13 40M0 32V41" stroke="#15181c" strokeWidth={2.2} strokeLinecap="round" />
      <path d="M0 32L-13 40M0 32L13 40" stroke="#6b7482" strokeWidth={0.6} strokeLinecap="round" />
      {[
        [-13, 40],
        [13, 40],
        [0, 41.4],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={1.7} fill="#0b0d10" />
      ))}

      <g transform="translate(2 2.5)" fill="#0b1220" opacity={0.25}>
        <path d={tube} />
        <path d="M-2-24V-34L-0.6-43H1L2-34V-24Z" />
      </g>

      <path d="M-1.9-33L-0.9-43.4Q0-44.4 0.9-43.4L1.9-33Z" fill="#1b1e23" stroke="#0b0d10" strokeWidth={0.3} />
      <path d="M-1.1-34L-0.5-42.6H0.7L1.2-34Z" fill="#e3c68c" />
      <path d="M-2-38.4H2M-2.1-35.8H2.1" stroke="#dfe4ea" strokeWidth={1.1} />
      <rect x={-2.5} y={-33.4} width={5} height={8.6} rx={0.9} fill={`url(#${id}wood)`} stroke="#0b0d10" strokeWidth={0.3} />
      <path d={tube} fill={`url(#${id}wood)`} stroke="#0b0d10" strokeWidth={0.4} />
      {[-33, -25, -1.4, 20].map((y) => (
        <rect key={y} x={-2.8} y={y - 0.9} width={5.6} height={1.8} rx={0.5} fill={`url(#${id}silver)`} stroke="#5b6470" strokeWidth={0.3} />
      ))}
      <rect x={-7.1} y={30.6} width={14.2} height={1.9} rx={0.9} fill={`url(#${id}silver)`} stroke="#5b6470" strokeWidth={0.35} />

      <path d="M2.4-22V-4M-2.4 2V18" stroke="#5b6470" strokeWidth={1.1} />
      <path d="M2.4-22V-4M-2.4 2V18" stroke="#ffffff" strokeWidth={0.45} />
      {[-21, -16.4, -11.8, -7, 3.4, 8, 12.6].map((y) => (
        <g key={y}>
          <circle cy={y} r={1.7} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.35} />
          <circle cy={y} r={0.8} fill="#15181c" />
        </g>
      ))}
      {[
        [3.8, -18.6],
        [4, -13.6],
        [4, -8.6],
        [-4, 5.6],
        [-4, 10.2],
        [4.2, 15.4],
        [-4.2, 16],
      ].map(([x, y]) => (
        <ellipse key={`${x},${y}`} cx={x} cy={y} rx={1.9} ry={1.1} transform={`rotate(${x > 0 ? 35 : -35} ${x} ${y})`} fill="#e9edf1" stroke="#5b6470" strokeWidth={0.35} />
      ))}
    </g>
  );
}
