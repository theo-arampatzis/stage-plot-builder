import { useId } from "react";

const keys = [-7, -3.4, 0.2, 3.8, 7.4, 11, 14.6, 18.2, 23.6, 27, 30.4];

/** Flute in its open case, which makes it easy to see on a stage. Drawn slightly larger than life. */
export default function FluteArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}silver`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8b95a3" />
          <stop offset="0.3" stopColor="#ffffff" />
          <stop offset="0.65" stopColor="#c3cad3" />
          <stop offset="1" stopColor="#6b7482" />
        </linearGradient>
        <linearGradient id={`${id}velvet`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e2f6b" />
          <stop offset="1" stopColor="#3a55b0" />
        </linearGradient>
      </defs>

      <rect x={-39} y={-8} width={82} height={20} rx={3} fill="#0b1220" opacity={0.25} />
      <rect x={-41} y={-10} width={82} height={20} rx={3} fill="#23272e" stroke="#0b0d10" strokeWidth={0.6} />
      <path d="M-38-9.2H38" stroke="#6b7482" strokeWidth={0.5} strokeLinecap="round" />
      <rect x={-39} y={-7.6} width={78} height={15.2} rx={2} fill={`url(#${id}velvet)`} stroke="#131b3d" strokeWidth={0.5} />
      <path d="M-37.6-6.4H37.6" stroke="#0f1838" strokeWidth={1.4} opacity={0.5} />
      {[-22, 22].map((x) => (
        <rect key={x} x={x - 2.4} y={8.6} width={4.8} height={2.8} rx={0.7} fill="#d9a43a" stroke="#6f4407" strokeWidth={0.35} />
      ))}
      <path d="M-6 10V12.4Q-6 13.4-5 13.4H5Q6 13.4 6 12.4V10" fill="none" stroke="#15181c" strokeWidth={1.7} strokeLinecap="round" />

      <rect x={-36} y={1} width={72} height={3.4} rx={1.7} fill="#0b1220" opacity={0.45} />
      <rect x={-36.6} y={-2} width={73.2} height={4} rx={1} fill={`url(#${id}silver)`} stroke="#5b6470" strokeWidth={0.4} />
      <rect x={-37.4} y={-2.4} width={2} height={4.8} rx={0.8} fill="#e5e9ee" stroke="#5b6470" strokeWidth={0.35} />
      <rect x={-29.6} y={-3.2} width={8.4} height={5.6} rx={2.6} fill={`url(#${id}silver)`} stroke="#5b6470" strokeWidth={0.4} />
      <ellipse cx={-25.4} cy={-0.8} rx={1.9} ry={1.2} fill="#1b1e23" />
      {[-14.4, 21.4].map((x) => (
        <g key={x}>
          <rect x={x - 1.4} y={-2.6} width={2.8} height={5.2} rx={0.6} fill="#e5e9ee" stroke="#5b6470" strokeWidth={0.35} />
          <path d={`M${x}-2.2V2.2`} stroke="#8b95a3" strokeWidth={0.4} />
        </g>
      ))}
      <path d="M-10-2.8H19.4M23.4-2.8H33" stroke="#5b6470" strokeWidth={1} strokeLinecap="round" />
      <path d="M-10-3H19.4M23.4-3H33" stroke="#ffffff" strokeWidth={0.4} strokeLinecap="round" />
      {keys.map((x) => (
        <g key={x}>
          <circle cx={x} cy={-0.3} r={1.75} fill="#e9edf1" stroke="#5b6470" strokeWidth={0.4} />
          <circle cx={x} cy={-0.3} r={0.8} fill="#aab3bf" />
          <circle cx={x - 0.5} cy={-0.9} r={0.4} fill="#ffffff" />
        </g>
      ))}
      <path d="M8 2.4Q10 4.8 12.6 3.6M22.6 2.6Q25 4.8 27.6 3.4" fill="none" stroke="#d5dae1" strokeWidth={1.1} strokeLinecap="round" />
    </g>
  );
}
