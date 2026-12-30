import { useId } from "react";
import { GuitarStand, GuitarStandRests } from "./GuitarParts";

const body =
  "M-3 7C-13 6.4 -15.6 11 -15.2 16C-15 20.4 -12.4 20.6 -12.6 24C-12.8 27.4 -19.6 28.6 -19.4 36.4C-19.2 44.6 -10 47 0 47C10 47 19.2 44.6 19.4 36.4C19.6 28.6 12.8 27.4 12.6 24C12.4 20.6 15 20.4 15.2 16C15.6 11 13 6.4 3 7Z";

const nut = -34;
const frets = Array.from({ length: 16 }, (_, i) => nut + 64 * (1 - 2 ** (-(i + 1) / 12)));

/** Classical guitar on a stand. The neck is wide, the strings are nylon and the headstock has two slots. */
export default function ClassicalGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}top`} cx="45%" cy="55%" r="65%">
          <stop offset="0" stopColor="#f0b36a" />
          <stop offset="0.65" stopColor="#d5823a" />
          <stop offset="1" stopColor="#9d4f1c" />
        </radialGradient>
        <radialGradient id={`${id}hole`} cy="35%">
          <stop offset="0" stopColor="#0a0503" />
          <stop offset="1" stopColor="#3f2110" />
        </radialGradient>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
      </defs>
      <GuitarStand y={45} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}top)`} stroke="#3d1a0c" strokeWidth={1.3} />
      <g clipPath={`url(#${id}clip)`} stroke="#8a4517" strokeWidth={0.25} opacity={0.4}>
        {[-17, -14.4, -11.8, -9.2, -6.6, -4, 4, 6.6, 9.2, 11.8, 14.4, 17].map((x) => (
          <line key={x} x1={x} x2={x} y1={6} y2={47} />
        ))}
      </g>
      <path d={body} transform="translate(0 1.5) scale(0.945)" fill="none" stroke="#f7dcae" strokeWidth={0.4} />
      <circle cy={21} r={6.6} fill="#5a2411" />
      <circle cy={21} r={6} fill="none" stroke="#2a9d8f" strokeWidth={0.7} strokeDasharray="0.9 0.7" />
      <circle cy={21} r={5.2} fill="none" stroke="#f3e3b8" strokeWidth={0.4} />
      <circle cy={21} r={4.7} fill={`url(#${id}hole)`} />
      <rect x={-8.6} y={35} width={17.2} height={2.8} rx={0.7} fill="#4a1f10" stroke="#2b100a" strokeWidth={0.3} />
      <rect x={-3.8} y={34.4} width={7.6} height={4} rx={0.5} fill="#5f2a16" stroke="#2b100a" strokeWidth={0.3} />
      <path d="M-3.4 35.2H3.4" stroke="#fdfbf4" strokeWidth={0.6} />

      {[-1, 1].map((side) =>
        [-38.6, -41.8, -45].map((y) => (
          <g key={`${side} ${y}`}>
            <path d={`M${side * 3} ${y}H${side * 5.6}`} stroke="#d9a43a" strokeWidth={0.7} />
            <rect x={side * 6.4 - 1.1} y={y - 1.1} width={2.2} height={2.2} rx={0.8} fill="#fdf6e3" stroke="#8b8470" strokeWidth={0.25} />
          </g>
        )),
      )}
      <path d="M-2.6-34L-4.2-36.4V-47.4Q-2.4-47.4-1.8-48.8Q0-50 1.8-48.8Q2.4-47.4 4.2-47.4V-36.4L2.6-34Z" fill="#7a3a1c" stroke="#3d1a0c" strokeWidth={0.4} />
      {[-2, 2].map((x) => (
        <g key={x}>
          <rect x={x - 0.85} y={-46.4} width={1.7} height={9.2} rx={0.85} fill="#1a0a05" />
          {[-38.6, -41.8, -45].map((y) => (
            <rect key={y} x={x - 0.85} y={y - 0.5} width={1.7} height={1} fill="#f3e3b8" />
          ))}
        </g>
      ))}
      <path d="M-3 16.4L-2.5-34H2.5L3 16.4Q0 15.4-3 16.4Z" fill="#2b1710" />
      {frets.map((y) => (
        <line key={y} x1={-2.6} x2={2.6} y1={y} y2={y} stroke="#d5dae1" strokeWidth={0.35} />
      ))}
      <rect x={-2.5} y={-34.5} width={5} height={0.9} fill="#fdfbf4" />
      {[-5, -3, -1, 1, 3, 5].map((step) => (
        <line key={step} x1={step * 0.6} y1={35.2} x2={step * 0.4} y2={-34} stroke={step < 0 ? "#e2c79a" : "#ffffff"} strokeWidth={0.26} />
      ))}
      <GuitarStandRests y={46} />
    </g>
  );
}
