import { useId } from "react";

const neck = "M-34-58C-16-60-8-24 36-47";

/** A point on the neck's curve, from 0 at the column to 1 at the soundbox. */
function getNeckPoint(t: number) {
  const mix = (a: number, b: number, c: number, d: number) =>
    a * (1 - t) ** 3 + 3 * b * t * (1 - t) ** 2 + 3 * c * t ** 2 * (1 - t) + d * t ** 3;
  return { x: mix(-34, -16, -8, 36), y: mix(-58, -60, -24, -47) };
}

// The strings run straight down from the neck to the soundbox.
const strings = Array.from({ length: 30 }, (_, index) => {
  const { x, y } = getNeckPoint(0.09 + index * 0.0297);
  return { x, top: y, bottom: 60 - (x + 28) * 1.55, note: index % 7 };
});

/** Concert harp from the side, with its column on the left. Drawn a little smaller than life. */
export default function HarpArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}gold`}>
          <stop offset="0" stopColor="#8a560b" />
          <stop offset="0.35" stopColor="#ffe69a" />
          <stop offset="0.65" stopColor="#d99f2c" />
          <stop offset="1" stopColor="#7a4a08" />
        </linearGradient>
        <linearGradient id={`${id}wood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d88b45" />
          <stop offset="0.5" stopColor="#a4541f" />
          <stop offset="1" stopColor="#5c290f" />
        </linearGradient>
      </defs>

      <g transform="translate(3 3.5)" fill="#0b1220" opacity={0.22}>
        <path d="M-30.6 66L39-44L45-40L-12 69Z" />
        <rect x={-39} y={-64} width={6} height={130} />
        <rect x={-45} y={64} width={36} height={8} rx={3} />
        <path d={neck} fill="none" stroke="#0b1220" strokeWidth={6} />
      </g>

      {strings.map(({ x, top, bottom, note }) => (
        <path key={x} d={`M${x} ${top}V${bottom}`} stroke={note === 0 ? "#dc2626" : note === 3 ? "#1f2937" : "#9c9484"} strokeWidth={0.5} />
      ))}

      <path d="M-30.6 66L39-44.5Q43.6-47 45.4-41L-11 69Z" fill={`url(#${id}wood)`} stroke="#3f1a08" strokeWidth={0.9} strokeLinejoin="round" />
      <path d="M-29.4 65.4L39.6-43" stroke="#f3cf8c" strokeWidth={1.5} />
      {[0.2, 0.36, 0.52, 0.68].map((t) => (
        <ellipse key={t} cx={-17 + t * 59} cy={64 - t * 101} rx={1.6} ry={4.2} transform={`rotate(32 ${-17 + t * 59} ${64 - t * 101})`} fill="#1c0e07" stroke="#e9bd63" strokeWidth={0.4} />
      ))}

      <path d={neck} fill="none" stroke="#5c290f" strokeWidth={8.4} strokeLinecap="round" />
      <path d={neck} fill="none" stroke="#b8662b" strokeWidth={6.8} strokeLinecap="round" />
      <path d={neck} transform="translate(0 1.4)" fill="none" stroke="#e9bd63" strokeWidth={2.4} />
      <path d={neck} transform="translate(0-2.3)" fill="none" stroke="#f0b477" strokeWidth={0.7} strokeLinecap="round" />
      {strings.map(({ x, top }) => (
        <circle key={x} cx={x} cy={top + 1.3} r={0.65} fill="#fff7dc" stroke="#7a4a08" strokeWidth={0.25} />
      ))}

      <rect x={-39.4} y={-60} width={6.8} height={125} fill={`url(#${id}gold)`} stroke="#6f4407" strokeWidth={0.6} />
      <path d="M-37.7-48V48M-36-48V48M-34.3-48V48" stroke="#8a560b" strokeWidth={0.45} />
      {[-51, 50].map((y) => (
        <g key={y}>
          <rect x={-40.6} y={y} width={9.2} height={3} rx={1.2} fill={`url(#${id}gold)`} stroke="#6f4407" strokeWidth={0.5} />
          <rect x={-40.1} y={y + 4.2} width={8.2} height={1.8} rx={0.9} fill={`url(#${id}gold)`} stroke="#6f4407" strokeWidth={0.4} />
        </g>
      ))}
      <path d="M-42-59Q-43.6-66-40.6-69.6L-38.6-66L-36-71.4L-33.4-66L-31.4-69.6Q-28.4-66-30-59Z" fill={`url(#${id}gold)`} stroke="#6f4407" strokeWidth={0.6} strokeLinejoin="round" />
      <rect x={-42.6} y={-60.6} width={13.2} height={3} rx={1.4} fill={`url(#${id}gold)`} stroke="#6f4407" strokeWidth={0.5} />

      <path d="M-44 64H-10Q-8 64-8 66.4V70H-46V66.4Q-46 64-44 64Z" fill={`url(#${id}wood)`} stroke="#3f1a08" strokeWidth={0.7} />
      <path d="M-45 66H-9" stroke="#e9bd63" strokeWidth={0.9} />
      {[-42, -12].map((x) => (
        <rect key={x} x={x - 3} y={69.6} width={6} height={3} rx={1.2} fill={`url(#${id}gold)`} stroke="#6f4407" strokeWidth={0.4} />
      ))}
      {[-24, -19, -14].map((x) => (
        <rect key={x} x={x - 1.3} y={67.6} width={2.6} height={4.4} rx={0.8} fill="#e9bd63" stroke="#6f4407" strokeWidth={0.3} />
      ))}
    </g>
  );
}
