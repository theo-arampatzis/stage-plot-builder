type TubeProps = {
  d: string;
  width?: number;
  metal?: "brass" | "silver";
};

const metals = {
  brass: { edge: "#6f4407", fill: "#d99f2c", shine: "#fff0b8" },
  silver: { edge: "#5b6470", fill: "#c3cad3", shine: "#ffffff" },
};

/** A metal tube along a path, with a line of light on it. */
export function Tube({ d, width = 2.2, metal = "brass" }: TubeProps) {
  const { edge, fill, shine } = metals[metal];
  return (
    <g fill="none" strokeLinejoin="round">
      <path d={d} stroke={edge} strokeWidth={width + 0.7} />
      <path d={d} stroke={fill} strokeWidth={width} />
      <path d={d} transform={`translate(0 ${-width * 0.2})`} stroke={shine} strokeWidth={width * 0.28} />
    </g>
  );
}

/** Mouthpiece of a trumpet or trombone, with its tube to the right. */
export function Mouthpiece({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} stroke="#5b6470" strokeWidth={0.4}>
      <path d="M0-2.4Q4-2 5.4-0.9H9V0.9H5.4Q4 2 0 2.4Z" fill="#d5dae1" />
      <rect x={-1} y={-2.9} width={1.6} height={5.8} rx={0.8} fill="#f4f6f8" />
    </g>
  );
}
