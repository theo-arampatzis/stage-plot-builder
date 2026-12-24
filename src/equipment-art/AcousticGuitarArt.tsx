import { useId } from "react";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";

const body =
  "M0 3C-8 3-13.5 6-13.5 13C-13.5 18-10.5 19-10.5 22C-10.5 25-19 27-19 35.5C-19 44-10 47 0 47C10 47 19 44 19 35.5C19 27 10.5 25 10.5 22C10.5 19 13.5 18 13.5 13C13.5 6 8 3 0 3Z";

/** Acoustic guitar on a stand, facing the audience. */
export default function AcousticGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}top`} cx="45%" cy="50%" r="65%">
          <stop offset="0" stopColor="#f4d290" />
          <stop offset="0.65" stopColor="#dba552" />
          <stop offset="1" stopColor="#a4652a" />
        </radialGradient>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
      </defs>
      <GuitarStand y={45} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}top)`} />
      <g clipPath={`url(#${id}clip)`} stroke="#9a5f26" strokeWidth={0.25} opacity={0.35}>
        {[-17, -14.5, -12, -9.5, -7, -4.5, 4.5, 7, 9.5, 12, 14.5, 17].map((x) => (
          <line key={x} x1={x} x2={x} y1={3} y2={47} />
        ))}
      </g>
      <path d={body} fill="none" stroke="#5b2f14" strokeWidth={1.1} />
      <path d={body} fill="none" stroke="#fbeecb" strokeWidth={0.4} transform="translate(0 1.4) scale(0.945)" />
      <path d="M3.5 24C8 24 12 27 11.5 31C11 34 7 33 5 30Z" fill="#4a2411" opacity={0.85} />
      <circle cy={20} r={5.4} fill="#5b2f14" />
      <circle cy={20} r={5} fill="none" stroke="#f3dcae" strokeWidth={0.5} />
      <circle cy={20} r={4.3} fill="#1c0e07" />
      <path d="M-7.5 35.5Q-7.5 34-6 34H6Q7.5 34 7.5 35.5T6 37H-6Q-7.5 37-7.5 35.5Z" fill="#3a2012" />
      <rect x={-3.4} y={34.6} width={6.8} height={0.6} fill="#fdfbf4" />
      {[-2.2, -1.3, -0.4, 0.5, 1.4, 2.2].map((x) => (
        <circle key={x} cx={x} cy={36.1} r={0.35} fill="#fdfbf4" />
      ))}
      <path d="M-2-35L-3.6-38.5L-3-49Q0-50.6 3-49L3.6-38.5L2-35Z" fill="#5b2f14" stroke="#2c1508" strokeWidth={0.4} />
      {[-1, 1].flatMap((side) =>
        [-40, -43.3, -46.6].map((y) => (
          <g key={`${side}${y}`}>
            <rect x={side * 5.2 - 1.2} y={y - 0.8} width={2.4} height={1.6} rx={0.8} fill="#f3efe0" stroke="#8b8470" strokeWidth={0.25} />
            <circle cx={side * 1.9} cy={y} r={0.55} fill="#e5e7eb" />
          </g>
        )),
      )}
      <GuitarNeck bottom={15} top={-35} wood="#8a5a30" fretboard="#38200f" strings={6} bridgeY={35} />
      <GuitarStandRests y={46} />
    </g>
  );
}
