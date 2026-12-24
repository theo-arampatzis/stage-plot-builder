import { useId } from "react";
import PianoKeys from "./PianoKeys";

const folds = Array.from({ length: 10 }, (_, index) => -7 + index * 1.7);
const foldWidth = 1.7;

/** Piano accordion from the front. The player's right hand is on the piano keys. */
export default function AccordionArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}red`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0566a" />
          <stop offset="0.45" stopColor="#b91c33" />
          <stop offset="1" stopColor="#6d0d1e" />
        </linearGradient>
        <linearGradient id={`${id}chrome`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8b95a3" />
          <stop offset="0.45" stopColor="#f8fafc" />
          <stop offset="1" stopColor="#98a2b0" />
        </linearGradient>
        <linearGradient id={`${id}fold`}>
          <stop offset="0" stopColor="#0e1013" />
          <stop offset="0.5" stopColor="#5a626e" />
          <stop offset="1" stopColor="#1b1e23" />
        </linearGradient>
      </defs>

      <rect x={-26} y={-20} width={56} height={46} rx={4} fill="#0b1220" opacity={0.25} />

      {/* Bellows */}
      {folds.map((x, index) => (
        <path
          key={x}
          d={`M${x}-19.6L${x + foldWidth / 2}-21.4L${x + foldWidth}-19.6V20.6L${x + foldWidth / 2} 22.4L${x} 20.6Z`}
          fill={`url(#${id}fold)`}
          stroke={index % 2 ? "#b91c33" : "#0b0d10"}
          strokeWidth={0.2}
        />
      ))}
      {folds.map((x) => (
        <g key={x}>
          <path d={`M${x + 0.15}-19.4L${x + foldWidth / 2}-21.2L${x + foldWidth - 0.15}-19.4`} fill="none" stroke={`#dfe4ea`} strokeWidth={0.55} />
          <path d={`M${x + 0.15} 20.4L${x + foldWidth / 2} 22.2L${x + foldWidth - 0.15} 20.4`} fill="none" stroke={`#dfe4ea`} strokeWidth={0.55} />
        </g>
      ))}

      {/* Keyboard side */}
      <rect x={-29} y={-21} width={13} height={43} rx={1.6} fill="#1b1e23" stroke="#0b0d10" strokeWidth={0.4} />
      <g transform="rotate(-90)">
        <PianoKeys left={-21} top={-28.2} width={41} height={11} count={15} firstNote={2} />
      </g>
      <path d="M-17-22H-9Q-7-22-7-20V21Q-7 23-9 23H-17Z" fill={`url(#${id}red)`} stroke="#4c0814" strokeWidth={0.5} />
      <path d="M-16.4-20.6V21.6" stroke="#fda4af" strokeWidth={0.4} opacity={0.8} />
      <rect x={-14.6} y={-13} width={5.6} height={32} rx={1.6} fill={`url(#${id}chrome)`} stroke="#5b6470" strokeWidth={0.3} />
      {Array.from({ length: 12 }, (_, index) => (
        <path key={index} d={`M-13.8 ${-11 + index * 2.5}Q-11.8 ${-12.4 + index * 2.5}-9.8 ${-11 + index * 2.5}`} fill="none" stroke="#1b1e23" strokeWidth={0.9} strokeLinecap="round" />
      ))}
      {[-19.4, -17.2, -15].map((y, index) => (
        <g key={y}>
          <rect x={-14.4} y={y} width={5.2} height={1.6} rx={0.5} fill={index === 1 ? "#1b1e23" : "#f8fafc"} stroke="#4c0814" strokeWidth={0.2} />
          <circle cx={-10.4} cy={y + 0.8} r={0.35} fill="#ef4444" />
        </g>
      ))}

      {/* Bass side */}
      <path d="M10-22H24Q27-22 27-19V20Q27 23 24 23H10Z" fill={`url(#${id}red)`} stroke="#4c0814" strokeWidth={0.5} />
      <path d="M11-20.8H23.6Q25.6-20.8 25.6-18.8" fill="none" stroke="#fecdd3" strokeWidth={0.6} strokeLinecap="round" opacity={0.8} />
      <rect x={11.6} y={-17} width={9} height={35} rx={1.4} fill={`url(#${id}chrome)`} stroke="#5b6470" strokeWidth={0.3} />
      {Array.from({ length: 13 }, (_, row) =>
        [0, 1, 2, 3].map((column) => (
          <circle
            key={`${row}${column}`}
            cx={13.1 + column * 2}
            cy={-15 + row * 2.55 + column * 0.5}
            r={0.72}
            fill={(row + column) % 5 === 0 ? "#1b1e23" : "#ffffff"}
            stroke="#5b6470"
            strokeWidth={0.2}
          />
        )),
      )}
      <path d="M23.6-18.6Q25.4 0 23.6 19.6" fill="none" stroke="#15181c" strokeWidth={2} strokeLinecap="round" />
      <path d="M23.3-16Q24.9 0 23.3 17" fill="none" stroke="#6b7482" strokeWidth={0.4} />

      {/* Straps that hold the bellows closed */}
      {[-21.2, 20.4].map((y) => (
        <g key={y}>
          <rect x={-8.6} y={y} width={3} height={1.9} rx={0.5} fill="#15181c" />
          <circle cx={-7.1} cy={y + 0.95} r={0.5} fill="#e5e7eb" />
        </g>
      ))}
    </g>
  );
}
