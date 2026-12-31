export type Point = [x: number, y: number];

/** Every combination of the columns and the rows. */
export const grid = (xs: number[], ys: number[]): Point[] => ys.flatMap((y) => xs.map((x): Point => [x, y]));

/** Evenly spaced numbers, both ends included. */
export const spread = (from: number, to: number, count: number) =>
  Array.from({ length: count }, (_, i) => from + ((to - from) * i) / (count - 1));

const short = (value: number) => Number(value.toFixed(2));

export const circles = (points: Point[], r: number) =>
  points.map(([x, y]) => `M${short(x - r)} ${short(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`).join("");

/** Rectangles around their middles. */
export const boxes = (points: Point[], width: number, height: number) =>
  points.map(([x, y]) => `M${short(x - width / 2)} ${short(y - height / 2)}h${width}v${height}h${-width}Z`).join("");

/** A line from the middle of each knob towards its edge, each knob turned differently. */
export const pointers = (points: Point[], from: number, to: number) =>
  points
    .map(([x, y], i) => {
      const angle = ((((i * 67 + 40) % 250) - 125) * Math.PI) / 180;
      const [dx, dy] = [Math.sin(angle), -Math.cos(angle)];
      return `M${short(x + dx * from)} ${short(y + dy * from)}L${short(x + dx * to)} ${short(y + dy * to)}`;
    })
    .join("");
