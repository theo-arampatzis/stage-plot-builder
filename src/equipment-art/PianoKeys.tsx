import { useId } from "react";

// White keys numbered from A. These have a black key after them: A, C, D, F and G.
const notesWithBlackKey = [0, 2, 3, 5, 6];

type PianoKeysProps = {
  left: number;
  top: number;
  width: number;
  height: number;
  /** Number of white keys. */
  count: number;
  /** The first white key, counted from A = 0. */
  firstNote: number;
};

/** A row of piano keys, with the player at the top. */
export default function PianoKeys({ left, top, width, height, count, firstNote }: PianoKeysProps) {
  const id = useId();
  const keyWidth = width / count;
  const blackHeight = height * 0.62;
  const blackTop = top + height - blackHeight;

  return (
    <g>
      <defs>
        <linearGradient id={`${id}keys`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dcdfe4" />
        </linearGradient>
      </defs>
      {Array.from({ length: count }, (_, i) => (
        <rect key={i} x={left + i * keyWidth + 0.1} y={top} width={keyWidth - 0.2} height={height} rx={0.35} fill={`url(#${id}keys)`} />
      ))}
      <rect x={left} y={top + height - 0.2} width={width} height={0.8} fill="#b91c1c" />
      {Array.from({ length: count - 1 }, (_, i) =>
        notesWithBlackKey.includes((i + firstNote) % 7) ? (
          <g key={i}>
            <rect x={left + (i + 1) * keyWidth - 0.7} y={blackTop} width={1.4} height={blackHeight} rx={0.3} fill="#0b0d10" />
            <rect x={left + (i + 1) * keyWidth - 0.4} y={blackTop + 0.6} width={0.5} height={blackHeight - 1.6} rx={0.2} fill="#4b535f" />
          </g>
        ) : null,
      )}
    </g>
  );
}
