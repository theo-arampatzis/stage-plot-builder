import { useId } from "react";
import { Mouthpiece, Tube } from "./BrassParts";

const bell = "M-26-9.4C-8-9.6 4-11.4 12.4-20V5C4-3.6-8-5.4-26-5.6Z";
const back = "M-24-7.5H-46A8.7 8.7 0 0 0-46 10H-14";
const slide = "M-22 4H54A3 3 0 0 1 54 10H-16";

/** Trombone from the side, with its slide pulled in. */
export default function TromboneArt() {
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
      </defs>

      <g transform="translate(2 2.5)" opacity={0.25}>
        <path d={bell} fill="#0b1220" />
        <path d={`${back}${slide}`} fill="none" stroke="#0b1220" strokeWidth={2.8} />
      </g>

      <Tube d="M-42-7.5V10M-34.5-7.5V10" width={1.3} />
      <Tube d={back} width={2.6} />
      <Tube d="M-13 4V10M47 4V10" width={1.6} metal="silver" />
      <Tube d={slide} width={1.9} metal="silver" />
      <Tube d="M48 4H54A3 3 0 0 1 54 10H48" width={2.2} />
      <Mouthpiece x={-30} y={4} size={1.15} />
      {[
        [-20, 4],
        [-20, 10],
        [-9, 4],
        [-9, 10],
        [46, 4],
        [46, 10],
      ].map(([x, y]) => (
        <rect key={`${x},${y}`} x={x} y={y - 1.7} width={3} height={3.4} rx={0.6} fill="#ffe69a" stroke="#6f4407" strokeWidth={0.35} />
      ))}
      {[
        [-47, -7.5],
        [-47, 10],
        [-27, -7.5],
      ].map(([x, y]) => (
        <rect key={`${x},${y}`} x={x} y={y - 1.9} width={2.4} height={3.8} rx={0.6} fill="#ffe69a" stroke="#6f4407" strokeWidth={0.35} />
      ))}

      <path d={bell} fill={`url(#${id}bell)`} stroke="#6f4407" strokeWidth={0.6} strokeLinejoin="round" />
      <ellipse cx={12.4} cy={-7.5} rx={3} ry={12.7} fill="#5a3606" stroke="#6f4407" strokeWidth={0.6} />
      <ellipse cx={12.4} cy={-7.5} rx={2.5} ry={12.1} fill="none" stroke="#ffe69a" strokeWidth={0.8} />
    </g>
  );
}
