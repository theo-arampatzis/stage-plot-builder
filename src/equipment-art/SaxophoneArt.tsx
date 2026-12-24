import { useId } from "react";

const tube =
  "M-6-25H-2.4L0 20C0.2 26.4 6.2 26.4 6.6 20C7.6 10 7 2.6 2.6-3L25.4-2.4C19.4 2.6 17.4 10 16.2 22C14.4 38.6-9.4 37.4-9.2 21Z";
const neck = "M-4.2-25C-4.2-33.4-8-37-16.4-34.6";

// The cups that close the tone holes along the body.
const cups = [
  { x: -4.4, y: -19, r: 1.5 },
  { x: -4.5, y: -14.8, r: 1.7 },
  { x: -4.6, y: -10.2, r: 1.9 },
  { x: -4.7, y: -5.4, r: 2 },
  { x: -4.8, y: 1.6, r: 2.4 },
  { x: -4.8, y: 7.4, r: 2.6 },
  { x: -4.8, y: 13.6, r: 2.8 },
];

/** Alto saxophone on a stand. Drawn slightly larger than life. */
export default function SaxophoneArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}brass`} gradientUnits="userSpaceOnUse" x1="-10" y1="0" x2="24" y2="6">
          <stop offset="0" stopColor="#9a6410" />
          <stop offset="0.12" stopColor="#ffe9a3" />
          <stop offset="0.27" stopColor="#d79a26" />
          <stop offset="0.45" stopColor="#8f5a0c" />
          <stop offset="0.56" stopColor="#ffe69a" />
          <stop offset="0.75" stopColor="#dda12c" />
          <stop offset="1" stopColor="#8a560b" />
        </linearGradient>
        <radialGradient id={`${id}bell`} cx="50%" cy="80%" r="80%">
          <stop offset="0" stopColor="#3d2404" />
          <stop offset="0.6" stopColor="#8c5a10" />
          <stop offset="1" stopColor="#d9a43a" />
        </radialGradient>
        <radialGradient id={`${id}cup`} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.5" stopColor="#dda531" />
          <stop offset="1" stopColor="#8a560b" />
        </radialGradient>
      </defs>

      <g fill="none" strokeLinecap="round">
        <path d="M4 29L-14 40M4 29L22 40M4 29V41" stroke="#15181c" strokeWidth={2.2} />
        <path d="M4 29L-14 40M4 29L22 40" stroke="#6b7482" strokeWidth={0.6} />
      </g>
      {[
        [-14, 40],
        [22, 40],
        [4, 41],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={1.8} fill="#0b0d10" />
      ))}

      <g transform="translate(2 2.5)" opacity={0.25}>
        <path d={tube} fill="#0b1220" />
        <path d={neck} fill="none" stroke="#0b1220" strokeWidth={3} />
      </g>

      <path d={neck} fill="none" stroke="#6f4407" strokeWidth={3.7} />
      <path d={neck} fill="none" stroke="#d99f2c" strokeWidth={2.9} />
      <path d="M-4.8-26C-4.8-32.8-8.4-35.8-15.8-34.2" transform="translate(0.1-0.9)" fill="none" stroke="#fff0b8" strokeWidth={0.7} />
      <path d="M-15.8-34.8L-18.6-33.6" stroke="#d8b48a" strokeWidth={2.6} />
      <path d="M-17.2-36.2L-27.4-30.6Q-28-29.6-26.8-29.2L-16-31.6Z" fill="#15181c" />
      <path d="M-18-35L-25.4-31" stroke="#6b7482" strokeWidth={0.6} strokeLinecap="round" />
      <path d="M-19.6-35.2L-18.2-31M-21.8-34L-20.6-30.5" stroke="#dfe4ea" strokeWidth={0.8} />

      <path d={tube} fill={`url(#${id}brass)`} stroke="#6f4407" strokeWidth={0.7} strokeLinejoin="round" />
      <path d="M-6.4 22C-6 31 7 34 12 25" fill="none" stroke="#fff3c4" strokeWidth={1.2} strokeLinecap="round" opacity={0.7} />
      <path d="M-9.2 20.6L0.1 19.6M6.6 20.4L16.3 21.4" stroke="#6f4407" strokeWidth={1.7} />
      <path d="M-9.2 20.6L0.1 19.6M6.6 20.4L16.3 21.4" stroke="#ffe69a" strokeWidth={0.8} />

      <ellipse cx={14} cy={-2.7} rx={11.6} ry={3.5} transform="rotate(1.5 14 -2.7)" fill={`url(#${id}bell)`} stroke="#6f4407" strokeWidth={0.6} />
      <ellipse cx={14} cy={-2.7} rx={11.1} ry={3} transform="rotate(1.5 14 -2.7)" fill="none" stroke="#ffe9a3" strokeWidth={0.6} />

      <path d="M-0.6 9.4H7.4" stroke="#6f4407" strokeWidth={1.8} />
      <path d="M-0.6 9.2H7.4" stroke="#ffe69a" strokeWidth={0.7} />
      <rect x={-6.8} y={-26.4} width={5.2} height={2.8} rx={0.7} fill={`url(#${id}cup)`} stroke="#6f4407" strokeWidth={0.4} />

      <path d="M-1.9-21L-0.2 17" stroke="#6f4407" strokeWidth={1.1} />
      <path d="M-1.9-21L-0.2 17" stroke="#fff0b8" strokeWidth={0.5} />
      {[-17, -8, 4, 12].map((y) => (
        <circle key={y} cx={-1.75 + (y + 21) * 0.045} cy={y} r={0.8} fill="#dda531" stroke="#6f4407" strokeWidth={0.25} />
      ))}
      <path d="M-7.6-12L-10-10.4V-4.6L-8-3.6M-8.6 9L-11 10.6V16.4L-9 17.4" fill="none" stroke="#6f4407" strokeWidth={1.6} strokeLinejoin="round" />
      <path d="M-7.6-12L-10-10.4V-4.6L-8-3.6M-8.6 9L-11 10.6V16.4L-9 17.4" fill="none" stroke="#efc25a" strokeWidth={0.8} strokeLinejoin="round" />
      {cups.map(({ x, y, r }) => (
        <g key={y}>
          <circle cx={x} cy={y} r={r} fill={`url(#${id}cup)`} stroke="#6f4407" strokeWidth={0.4} />
          <circle cx={x} cy={y} r={r * 0.5} fill="#f4f6f8" stroke="#a8b0ba" strokeWidth={0.2} />
        </g>
      ))}
      {[
        { x: 12.4, y: 7.6, r: 3 },
        { x: 11.6, y: 15, r: 3.1 },
        { x: 2.4, y: 29.6, r: 2.9 },
      ].map(({ x, y, r }) => (
        <g key={y}>
          <circle cx={x} cy={y} r={r} fill={`url(#${id}cup)`} stroke="#6f4407" strokeWidth={0.45} />
          <circle cx={x} cy={y} r={r * 0.55} fill="none" stroke="#8a560b" strokeWidth={0.4} />
          <path d={`M${x - r} ${y}H${x + r}`} stroke="#8a560b" strokeWidth={0.5} />
        </g>
      ))}
    </g>
  );
}
