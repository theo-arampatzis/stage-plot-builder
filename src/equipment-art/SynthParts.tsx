import { useId, type ReactNode } from "react";
import { Shade } from "./Shade";
import { boxes, circles, pointers, type Point } from "./synthPaths";

type SynthBodyProps = {
  width: number;
  depth: number;
  /** Distance of the stand's arms from the middle, or the place of each arm. Without it there is no stand. */
  stand?: number | [number, number];
  /** Shape of the shadow, seen by the player, for a synth that isn't a rectangle. */
  outline?: string;
  /** The synth as its player sees it: keys at the bottom, low notes at the left. */
  children: ReactNode;
};

/** Turns a synth around, so that its player stands at the top of the stage, and adds its stand and shadow. */
export function SynthBody({ width, depth, stand, outline, children }: SynthBodyProps) {
  const end = depth / 2 + 2.6;
  const arms = typeof stand === "number" ? [-stand, stand] : (stand ?? []);

  return (
    <g>
      {arms.map((x) => (
        <g key={x} strokeLinecap="round">
          <path d={`M${x} ${-end}V${end}`} stroke="#15181c" strokeWidth={2.4} />
          <path d={`M${x} ${-end}V${end}`} stroke="#5b6470" strokeWidth={0.7} />
          <path d={`M${x - 4} ${end}h8M${x - 4} ${-end}h8`} stroke="#0b0d10" strokeWidth={2} />
        </g>
      ))}
      {outline ? (
        <path d={outline} transform="translate(2 3) rotate(180)" fill="#0b1220" opacity={0.25} />
      ) : (
        <rect x={-width / 2 + 2} y={-depth / 2 + 3} width={width} height={depth} rx={2} fill="#0b1220" opacity={0.25} />
      )}
      <g transform="rotate(180)">{children}</g>
    </g>
  );
}

// White keys numbered from C. These have a black key after them: C, D, F, G and A.
const notesWithBlackKey = [0, 1, 3, 4, 5];

type SynthKeysProps = {
  left: number;
  right: number;
  top: number;
  bottom: number;
  /** Number of white keys. */
  count: number;
  /** The first white key, counted from C = 0. */
  firstNote?: number;
  /** Colors of the long keys, from the back to the front. */
  naturals?: string[];
  /** Colors of the short keys: the sides, the top and the front edge. */
  sharps?: [string, string, string];
};

const white = ["#c9ccd2", "#f4f5f7", "#ffffff"];
const blackKeys: [string, string, string] = ["#0b0d10", "#3a404a", "#8b929d"];

export function SynthKeys({ left, right, top, bottom, count, firstNote = 0, naturals = white, sharps = blackKeys }: SynthKeysProps) {
  const id = useId();
  const step = (right - left) / count;
  const length = (bottom - top) * 0.63;
  const gaps = Array.from({ length: count - 1 }, (_, i) => i + 1);
  const black = gaps.filter((i) => notesWithBlackKey.includes((i - 1 + firstNote) % 7)).map((i) => left + i * step);
  const middles = (y: number) => black.map((x): Point => [x, y]);

  return (
    <g>
      <Shade id={`${id}white`} down colors={naturals} />
      <rect x={left - 0.4} y={top - 0.4} width={right - left + 0.8} height={bottom - top + 0.8} fill="#07080a" />
      <rect x={left} y={top} width={right - left} height={bottom - top} rx={0.3} fill={`url(#${id}white)`} />
      <path d={gaps.map((i) => `M${(left + i * step).toFixed(2)} ${top}V${bottom}`).join("")} stroke="#50555e" strokeWidth={0.22} />
      <path d={boxes(middles(top + length / 2), step * 0.58, length)} fill={sharps[0]} />
      <path d={boxes(middles(top + length / 2 - 0.5), step * 0.3, length - 1.6)} fill={sharps[1]} />
      <path d={boxes(middles(top + length - 0.7), step * 0.36, 0.35)} fill={sharps[2]} />
    </g>
  );
}

type KnobsProps = {
  at: Point[];
  r?: number;
  body?: string;
  /** The middle of the knob, such as a metal cap. */
  cap?: string;
  line?: string;
  /** Color of a ring of marks around each knob. */
  marks?: string;
};

export function Knobs({ at, r = 1.1, body = "#0a0b0d", cap = "#2b3038", line = "#f4f5f7", marks }: KnobsProps) {
  return (
    <g fill="none">
      {marks && <path d={circles(at, r * 1.42)} stroke={marks} strokeWidth={0.36} strokeDasharray="0.14 0.5" />}
      <path d={circles(at, r)} fill={body} stroke="#000" strokeWidth={0.15} />
      <path d={circles(at, r * 0.62)} fill={cap} />
      <path d={pointers(at, r * 0.35, r)} stroke={line} strokeWidth={0.28} />
    </g>
  );
}

type SlidersProps = {
  xs: number[];
  top: number;
  bottom: number;
  /** Colors of the caps, used in turn. */
  caps?: string[];
  marks?: string;
  capWidth?: number;
};

export function Sliders({ xs, top, bottom, caps = ["#e8eaee"], marks = "#c3c8d0", capWidth = 1.3 }: SlidersProps) {
  const rows = [0, 0.25, 0.5, 0.75, 1].map((part) => top + part * (bottom - top));

  return (
    <g>
      <path d={xs.flatMap((x) => rows.map((y) => `M${(x - 0.65).toFixed(2)} ${y.toFixed(2)}h1.3`)).join("")} stroke={marks} strokeWidth={0.14} />
      <path d={xs.map((x) => `M${x.toFixed(2)} ${top}V${bottom}`).join("")} stroke="#000" strokeWidth={0.5} />
      {xs.map((x, i) => (
        <g key={x} transform={`translate(${x} ${top + (0.12 + ((i * 37 + 20) % 75) / 100) * (bottom - top)})`}>
          <rect x={-capWidth / 2} y={-0.45} width={capWidth} height={0.9} rx={0.2} fill="#0a0b0d" />
          <rect x={-capWidth / 2} y={-0.2} width={capWidth} height={0.4} fill={caps[i % caps.length]} />
        </g>
      ))}
    </g>
  );
}

type ButtonsProps = { at: Point[]; width?: number; height?: number; color?: string; light?: string };

/** `light` adds a small lamp at the top of each button. */
export function Buttons({ at, width = 1.3, height = 1.3, color = "#e8eaee", light }: ButtonsProps) {
  return (
    <g>
      <path d={boxes(at, width, height)} fill={color} stroke="#000" strokeWidth={0.16} />
      {light && <path d={circles(at.map(([x, y]): Point => [x, y - height * 0.2]), 0.24)} fill={light} />}
    </g>
  );
}

type WheelsProps = { xs: number[]; top: number; bottom: number; color?: string; ridges?: string };

export function Wheels({ xs, top, bottom, color = "#23272e", ridges = "#5b636f" }: WheelsProps) {
  const rows = Array.from({ length: Math.round((bottom - top) / 0.7) - 1 }, (_, i) => top + 0.7 * (i + 1));

  return (
    <g>
      {xs.map((x) => (
        <g key={x}>
          <rect x={x - 1.15} y={top - 0.5} width={2.3} height={bottom - top + 1} rx={0.4} fill="#000" />
          <rect x={x - 0.75} y={top} width={1.5} height={bottom - top} rx={0.5} fill={color} />
          <path d={rows.map((y) => `M${x - 0.7} ${y.toFixed(2)}h1.4`).join("")} stroke={ridges} strokeWidth={0.2} />
        </g>
      ))}
    </g>
  );
}

type WoodProps = { x: number; y: number; width: number; height: number; id: string; line?: string };

/** A wooden board filled with the gradient `id`, with its grain along the longer side. */
export function Wood({ x, y, width, height, id, line = "#2c1509" }: WoodProps) {
  const across = width > height;
  const grain = [0.22, 0.48, 0.74]
    .map((part, i) => {
      const bend = (i % 2 ? -0.12 : 0.12) * (across ? height : width);
      return across
        ? `M${x + 0.5} ${y + part * height}q${width / 4} ${bend} ${width / 2} 0t${width / 2 - 1} 0`
        : `M${x + part * width} ${y + 0.5}q${bend} ${height / 4} 0 ${height / 2}t0 ${height / 2 - 1}`;
    })
    .join("");

  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx={0.4} fill={`url(#${id})`} stroke={line} strokeWidth={0.25} />
      <path d={grain} fill="none" stroke={line} strokeWidth={0.18} opacity={0.6} />
    </g>
  );
}
