import { useId } from "react";

const whiteKeys = 52;
const keyWidth = 122 / whiteKeys;
const left = -61;
// An 88-key keyboard starts on A. These notes have a black key after them: A, C, D, F and G.
const notesWithBlackKey = [0, 2, 3, 5, 6];

/** 88-key stage keyboard on a stand, about 130 cm wide. The player stands at the top. */
export default function KeyboardArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}case`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b424c" />
          <stop offset="1" stopColor="#1a1d22" />
        </linearGradient>
        <linearGradient id={`${id}front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#20242a" />
          <stop offset="1" stopColor="#0c0e10" />
        </linearGradient>
        <linearGradient id={`${id}keys`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dcdfe4" />
        </linearGradient>
        <linearGradient id={`${id}screen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7dd3fc" />
          <stop offset="1" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>

      {[-1, 1].map((side) => (
        <g key={side} strokeLinecap="round">
          <path d={`M${side * 44}-21V24`} stroke="#15181c" strokeWidth={3} />
          <path d={`M${side * 44}-21V24`} stroke="#5b6470" strokeWidth={0.9} />
          <path d={`M${side * 44 - 5} 24H${side * 44 + 5}M${side * 44 - 5}-21H${side * 44 + 5}`} stroke="#0b0d10" strokeWidth={2.6} />
        </g>
      ))}
      <rect x={-63} y={-15} width={131} height={36} rx={3} fill="#0b1220" opacity={0.25} />
      <rect x={-65} y={-18} width={130} height={32} rx={2.5} fill={`url(#${id}case)`} />
      <path d="M-65 12H65V15.5Q65 18 62.5 18H-62.5Q-65 18-65 15.5Z" fill={`url(#${id}front)`} />
      <line x1={-64.5} y1={12} x2={64.5} y2={12} stroke="#79828f" strokeWidth={0.4} />

      <rect x={left - 0.6} y={-17.4} width={123.2} height={15.6} rx={0.6} fill="#0b0d10" />
      {Array.from({ length: whiteKeys }, (_, i) => (
        <rect key={i} x={left + i * keyWidth + 0.1} y={-17} width={keyWidth - 0.2} height={14.6} rx={0.35} fill={`url(#${id}keys)`} />
      ))}
      <rect x={left} y={-2.6} width={122} height={0.8} fill="#b91c1c" />
      {Array.from({ length: whiteKeys - 1 }, (_, i) =>
        notesWithBlackKey.includes(i % 7) ? (
          <g key={i}>
            <rect x={left + (i + 1) * keyWidth - 0.7} y={-11.6} width={1.4} height={9} rx={0.3} fill="#0b0d10" />
            <rect x={left + (i + 1) * keyWidth - 0.4} y={-11} width={0.5} height={7.4} rx={0.2} fill="#4b535f" />
          </g>
        ) : null,
      )}

      <rect x={-11} y={0.6} width={22} height={9} rx={1} fill="#0b0d10" stroke="#6b7482" strokeWidth={0.4} />
      <rect x={-9.8} y={1.7} width={19.6} height={6.8} rx={0.5} fill={`url(#${id}screen)`} />
      <path d="M-8 6.8L-5 4L-2.5 5.6L1 3L4 5L8 3.4" fill="none" stroke="#ffffff" strokeWidth={0.6} opacity={0.85} />
      {[-57, -51].map((x) => (
        <g key={x}>
          <rect x={x - 1.6} y={0.8} width={3.2} height={8.6} rx={1.4} fill="#07080a" />
          <rect x={x - 1.1} y={3} width={2.2} height={3.4} rx={0.7} fill="#7b8593" />
        </g>
      ))}
      {[-43, -37, -31, -25, -19].map((x, i) => (
        <g key={x} transform={`translate(${x} 5) rotate(${i * 47 - 90})`}>
          <circle r={2.1} fill="#07080a" />
          <circle r={1.5} fill="#59626e" />
          <line y1={-0.4} y2={-1.9} stroke="#ffffff" strokeWidth={0.45} />
        </g>
      ))}
      {[0, 1].flatMap((row) =>
        Array.from({ length: 8 }, (_, i) => (
          <rect key={`${row}${i}`} x={17 + i * 5.4} y={1.6 + row * 4} width={4} height={2.4} rx={0.6} fill={row === 0 && i === 2 ? "#f87171" : row === 1 && i === 5 ? "#fbbf24" : "#9aa3b0"} />
        )),
      )}
    </g>
  );
}
