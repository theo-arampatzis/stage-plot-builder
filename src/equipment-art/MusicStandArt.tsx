import { useId } from "react";

const notes = [
  [4, 1.2], [8, 0], [12, 2.2], [17, 0.8],
  [5, 0.4], [10, 2], [14, 1], [18, 0],
  [4, 2], [7.6, 1], [13, 0.2], [16.6, 1.6],
];

/** Music stand with two pages of music, from above. The player stands at the top. */
export default function MusicStandArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}desk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#23272e" />
          <stop offset="1" stopColor="#59626f" />
        </linearGradient>
        <linearGradient id={`${id}page`}>
          <stop offset="0" stopColor="#d9d2c3" />
          <stop offset="0.25" stopColor="#fffdf7" />
          <stop offset="1" stopColor="#f3ecdd" />
        </linearGradient>
        <linearGradient id={`${id}tube`}>
          <stop offset="0" stopColor="#15181c" />
          <stop offset="0.4" stopColor="#8b95a3" />
          <stop offset="1" stopColor="#101215" />
        </linearGradient>
      </defs>

      <g transform="translate(0 11)">
        {[-52, 52, 180].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d="M1.6 2V28" stroke="#0b1220" strokeWidth={3} opacity={0.18} strokeLinecap="round" />
            <rect x={-1.3} width={2.6} height={27} rx={1.2} fill={`url(#${id}tube)`} />
            <rect x={-2} y={24.6} width={4} height={5.4} rx={1.8} fill="#0d0f12" />
          </g>
        ))}
      </g>

      <path d="M-23-15H27L25 20H-21Z" fill="#0b1220" opacity={0.25} />
      <path d="M-25-17H25L23 16Q22.9 18 21 18H-21Q-22.9 18-23 16Z" fill={`url(#${id}desk)`} stroke="#0b0d10" strokeWidth={0.6} />
      <path d="M-20.6 16.8H20.6" stroke="#aeb6c1" strokeWidth={0.5} strokeLinecap="round" />

      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M0-14.6Q10-16.4 21.4-14.8L20.4 13.4Q10 12 0 14Z" fill="#000000" opacity={0.3} transform="translate(0.7 0.8)" />
          <path d="M0-14.6Q10-16.4 21.4-14.8L20.4 13.4Q10 12 0 14Z" fill={`url(#${id}page)`} stroke="#8a8272" strokeWidth={0.35} />
          {[-10.6, -2.4, 5.8].map((y, staff) => (
            <g key={y} transform={`translate(0 ${y})`}>
              {[0, 0.9, 1.8, 2.7].map((line) => (
                <path key={line} d={`M2.4 ${line}Q10 ${line - 0.9} 19 ${line}`} fill="none" stroke="#6b7482" strokeWidth={0.22} />
              ))}
              {notes.slice(staff * 4, staff * 4 + 4).map(([x, height]) => (
                <g key={x} fill="#15181c">
                  <ellipse cx={x} cy={height} rx={0.95} ry={0.7} />
                  <path d={`M${x - 0.8} ${height}v3.6`} stroke="#15181c" strokeWidth={0.4} />
                </g>
              ))}
            </g>
          ))}
        </g>
      ))}
      <path d="M0-14.6V14" stroke="#8a8272" strokeWidth={0.5} />

      <rect x={-26} y={-19} width={52} height={4.4} rx={1.4} fill="#343a43" stroke="#0b0d10" strokeWidth={0.5} />
      <path d="M-24.4-18.1H24.4" stroke="#aeb6c1" strokeWidth={0.5} strokeLinecap="round" />
    </g>
  );
}
