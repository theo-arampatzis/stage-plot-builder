import { useId } from "react";
import { Mouthpiece, Tube } from "./BrassParts";

const bell = "M6-6.2C16-6.2 24-7.4 30.4-14.4V6.4C24-0.6 16-1.8 6-1.8Z";
const loop = "M14-4H18.6A5.2 5.2 0 0 1 18.6 6.4H-15A5.2 5.2 0 0 1-15-4H-10";

/** Trumpet from the side. Drawn slightly larger than life. */
export default function TrumpetArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}bell`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b87a14" />
          <stop offset="0.3" stopColor="#ffeaa6" />
          <stop offset="0.6" stopColor="#d99f2c" />
          <stop offset="1" stopColor="#82500a" />
        </linearGradient>
        <linearGradient id={`${id}valve`}>
          <stop offset="0" stopColor="#8a560b" />
          <stop offset="0.35" stopColor="#ffeaa6" />
          <stop offset="1" stopColor="#a86e12" />
        </linearGradient>
      </defs>

      <g transform="translate(2 2.5)" opacity={0.25} fill="#0b1220">
        <path d={bell} />
        <path d={loop} fill="none" stroke="#0b1220" strokeWidth={2.8} />
        <path d="M-32-4H8" stroke="#0b1220" strokeWidth={2.8} />
        <rect x={-7.2} y={-11} width={14.4} height={22} rx={2} />
      </g>

      <Tube d={loop} />
      <Tube d="M5 1.4H12.4A2.6 2.6 0 0 1 12.4 4.2" width={1.5} />
      <Tube d="M-27-4H8" />
      <Mouthpiece x={-34} y={-4} />
      <rect x={-21} y={-5.6} width={2.4} height={3.2} rx={0.5} fill="#ffe69a" stroke="#6f4407" strokeWidth={0.3} />
      <rect x={13.4} y={4.8} width={2.2} height={3.2} rx={0.5} fill="#ffe69a" stroke="#6f4407" strokeWidth={0.3} />

      <path d={bell} fill={`url(#${id}bell)`} stroke="#6f4407" strokeWidth={0.6} strokeLinejoin="round" />
      <ellipse cx={30.4} cy={-4} rx={2.6} ry={10.6} fill="#5a3606" stroke="#6f4407" strokeWidth={0.6} />
      <ellipse cx={30.4} cy={-4} rx={2.1} ry={10} fill="none" stroke="#ffe69a" strokeWidth={0.8} />

      {[-5.2, 0, 5.2].map((x) => (
        <g key={x}>
          <path d={`M${x}-16.6V-10`} stroke="#8b95a3" strokeWidth={1.1} />
          <rect x={x - 2.1} y={-18.4} width={4.2} height={2} rx={0.9} fill="#f4f6f8" stroke="#5b6470" strokeWidth={0.35} />
          <rect x={x - 2} y={-11.4} width={4} height={22} rx={0.8} fill={`url(#${id}valve)`} stroke="#6f4407" strokeWidth={0.45} />
          <rect x={x - 2.4} y={-12.6} width={4.8} height={2.6} rx={0.9} fill={`url(#${id}valve)`} stroke="#6f4407" strokeWidth={0.4} />
          <rect x={x - 2.4} y={9.6} width={4.8} height={2.2} rx={0.9} fill={`url(#${id}valve)`} stroke="#6f4407" strokeWidth={0.4} />
          <circle cx={x} cy={12.4} r={0.9} fill="#e9bd63" stroke="#6f4407" strokeWidth={0.3} />
        </g>
      ))}
      <path d="M11.4-5.6Q11-9.6 14-9.6T16.6-6.4" fill="none" stroke="#6f4407" strokeWidth={1.4} strokeLinecap="round" />
      <path d="M11.4-5.6Q11-9.6 14-9.6T16.6-6.4" fill="none" stroke="#efc25a" strokeWidth={0.8} strokeLinecap="round" />
      <circle cx={-13} cy={-7} r={2} fill="none" stroke="#6f4407" strokeWidth={1.3} />
      <circle cx={-13} cy={-7} r={2} fill="none" stroke="#efc25a" strokeWidth={0.7} />
    </g>
  );
}
