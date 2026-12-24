import { useId } from "react";

const body =
  "M0-8C2.5-8 3.5-8.6 6-7.6C10-6 11-1.5 10.2 3C9.9 5 10.1 6.6 11 8C8.2 9 7 11 7 14C7 17 8.8 19 12 20C11.4 21.6 12.2 23 12.8 26C13.6 31.5 9 35 0 35C-9 35-13.6 31.5-12.8 26C-12.2 23-11.4 21.6-12 20C-8.8 19-7 17-7 14C-7 11-8.2 9-11 8C-10.1 6.6-9.9 5-10.2 3C-11-1.5-10-6-6-7.6C-3.5-8.6-2.5-8 0-8Z";
const fHole = "M4.6 9.6C6.4 9.4 6.2 11.6 5.4 13.6C4.6 15.8 5 18.6 7.2 18";
const strings = [-1.2, -0.4, 0.4, 1.2];

/** Violin with its bow, facing the audience. Drawn slightly larger than life. */
export default function ViolinArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}top`} cx="42%" cy="45%" r="68%">
          <stop offset="0" stopColor="#e8954a" />
          <stop offset="0.55" stopColor="#bf5a20" />
          <stop offset="1" stopColor="#6e2710" />
        </radialGradient>
        <linearGradient id={`${id}ebony`}>
          <stop offset="0" stopColor="#15110f" />
          <stop offset="0.4" stopColor="#4b423d" />
          <stop offset="1" stopColor="#0f0c0a" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
      </defs>

      <g transform="translate(2 2.5)" fill="#0b1220" opacity={0.25}>
        <path d={body} />
        <path d="M-1.8-6V-40H1.8V-6Z" />
      </g>

      <path d={body} fill={`url(#${id}top)`} />
      <g clipPath={`url(#${id}clip)`} stroke="#7a3413" strokeWidth={0.25} opacity={0.35}>
        {[-11.5, -9.5, -7.5, -5.5, -3.5, 3.5, 5.5, 7.5, 9.5, 11.5].map((x) => (
          <line key={x} x1={x} x2={x} y1={-9} y2={35} />
        ))}
      </g>
      <path d="M-7.6-4C-9.4-1-8.8 3-8 5.4M-10 24C-11 28-8.4 31.4-5 32.4" fill="none" stroke="#ffd9a3" strokeWidth={1.1} strokeLinecap="round" opacity={0.55} />
      <path d={body} fill="none" stroke="#3f1508" strokeWidth={0.9} />
      <path d={body} fill="none" stroke="#2a0f06" strokeWidth={0.35} transform="translate(0 1.2) scale(0.91)" />

      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d={fHole} fill="none" stroke="#1c0a04" strokeWidth={0.9} strokeLinecap="round" />
          <circle cx={4.5} cy={10} r={0.75} fill="#1c0a04" />
          <circle cx={7.1} cy={17.6} r={0.85} fill="#1c0a04" />
        </g>
      ))}

      <path d="M-10.6 26C-8.6 23.8-3.6 24.6-2.6 28C-2 31.4-4 33.6-6.6 33.2C-9.8 32.6-11.6 29-10.6 26Z" fill="#17110e" />
      <path d="M-9.4 27C-8 25.8-5.4 26-4.4 27.4" fill="none" stroke="#6b5d55" strokeWidth={0.6} strokeLinecap="round" />

      <path d="M-1.7 20H1.7L2.4 23L1.1 33.6H-1.1L-2.4 23Z" fill={`url(#${id}ebony)`} />
      {strings.map((x) => (
        <circle key={x} cx={x * 1.25} cy={21.6} r={0.45} fill="#e8d9a8" />
      ))}

      <path d="M-1.6-8V-33H1.6V-8Z" fill="#a9582a" />
      <path d="M-2.3 8.6L-1.4-32H1.4L2.3 8.6Z" fill={`url(#${id}ebony)`} />
      <rect x={-1.5} y={-32.6} width={3} height={0.8} fill="#f4efe0" />

      <path d="M-1.6-32.5L-2-39Q-2-41 0-41T2-39L1.6-32.5Z" fill="#9c4a1e" stroke="#3f1508" strokeWidth={0.4} />
      <path d="M-0.9-33L-1.1-38.6H1.1L0.9-33Z" fill="#2a1008" />
      <circle cy={-41.6} r={2.7} fill="#b8612b" stroke="#3f1508" strokeWidth={0.45} />
      <path d="M1.5-41.6A1.5 1.5 0 1 1 0-43.1A0.9 0.9 0 1 1-0.3-41.3" fill="none" stroke="#3f1508" strokeWidth={0.45} />
      {[
        { side: -1, y: -34.2 },
        { side: 1, y: -35.4 },
        { side: -1, y: -37 },
        { side: 1, y: -38.2 },
      ].map(({ side, y }) => (
        <g key={y} fill="#1d1512">
          <rect x={side > 0 ? 1.4 : -4} y={y - 0.35} width={2.6} height={0.7} />
          <ellipse cx={side * 5} cy={y} rx={1.5} ry={1.1} />
          <circle cx={side * 5} cy={y} r={0.35} fill="#f4efe0" />
        </g>
      ))}

      <path d="M-3.6 15.6L-2.8 13Q0 11.6 2.8 13L3.6 15.6H2.2Q0 14 -2.2 15.6Z" fill="#edc98c" stroke="#7a4a1e" strokeWidth={0.3} />
      {strings.map((x) => (
        <path key={x} d={`M${x * 0.75}-32.4L${x * 1.5} 12.6L${x * 1.25} 21.4`} fill="none" stroke="#eef1f5" strokeWidth={0.22} />
      ))}

      <g transform="translate(19 0) rotate(5)">
        <path d="M0-39Q-2 0 0 34" transform="translate(1.8 2)" fill="none" stroke="#0b1220" strokeWidth={1.4} opacity={0.22} />
        <path d="M2-37.4L2.4 29" stroke="#8d8672" strokeWidth={1} />
        <path d="M2-37.4L2.4 29" stroke="#f7f2e2" strokeWidth={0.7} />
        <path d="M0-39Q-2 0 0 34" fill="none" stroke="#4a1a0b" strokeWidth={1.3} strokeLinecap="round" />
        <path d="M-0.2-38Q-2.2 0-0.2 33" fill="none" stroke="#b8653a" strokeWidth={0.35} />
        <path d="M-0.5-40L2.7-38.4V-36.8L0-36.4Z" fill="#f4efe0" stroke="#4a1a0b" strokeWidth={0.3} />
        <path d="M-0.4 26.4V22.6" stroke="#cfd5dd" strokeWidth={1.7} />
        <path d="M-0.4 27H3Q3.6 29.6 3 32.6H-0.2Z" fill="#17110e" />
        <circle cx={1.5} cy={29.9} r={0.7} fill="#e6edf3" />
        <rect x={-0.8} y={33.4} width={1.6} height={2.4} rx={0.5} fill="#d5dae1" stroke="#6b7482" strokeWidth={0.2} />
      </g>
    </g>
  );
}
