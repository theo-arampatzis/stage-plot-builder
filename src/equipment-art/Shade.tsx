type ShadeProps = {
  id: string;
  /** Spread evenly from the first to the last. */
  colors: string[];
  /** From the top to the bottom, instead of from the left to the right. */
  down?: boolean;
};

export function Shade({ id, colors, down }: ShadeProps) {
  return (
    <linearGradient id={id} x2={down ? 0 : 1} y2={down ? 1 : 0}>
      {colors.map((color, i) => <stop key={i} offset={i / (colors.length - 1)} stopColor={color} />)}
    </linearGradient>
  );
}

/** Brighter at the top left, for skins and balls. */
export function RoundShade({ id, colors }: Omit<ShadeProps, "down">) {
  return (
    <radialGradient id={id} cx="38%" cy="34%" r="75%">
      {colors.map((color, i) => <stop key={i} offset={i / (colors.length - 1)} stopColor={color} />)}
    </radialGradient>
  );
}
