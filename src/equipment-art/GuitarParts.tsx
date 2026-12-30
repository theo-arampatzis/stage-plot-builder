type NeckProps = {
  /** Where the fretboard meets the body. */
  bottom: number;
  /** Where the fretboard meets the headstock. */
  top: number;
  wood: string;
  fretboard: string;
  strings: number;
  bridgeY: number;
  fretCount?: number;
  /** From the headstock to the bridge, which decides the distances between the frets. */
  scale?: number;
  /** Colour of the marks on the fretboard. */
  marks?: string;
  markShape?: "dot" | "triangle" | "trapezoid";
};

/** Fretboard and strings, drawn over the guitar's body. */
export function GuitarNeck({
  bottom,
  top,
  wood,
  fretboard,
  strings,
  bridgeY,
  fretCount = 15,
  scale = (bottom - top) * 1.35,
  marks = "#f8f4e6",
  markShape = "dot",
}: NeckProps) {
  const frets = Array.from({ length: fretCount }, (_, i) => top + scale * (1 - 2 ** (-(i + 1) / 12)));
  const spread = 2.7;

  return (
    <g>
      <path d={`M-2.5 ${bottom}L-2 ${top}H2L2.5 ${bottom}Z`} fill={wood} />
      <path d={`M-2.1 ${bottom}L-1.7 ${top}H1.7L2.1 ${bottom}Z`} fill={fretboard} />
      {frets.map(
        (y) =>
          y < bottom - 0.5 && (
            <line key={y} x1={-1.9} x2={1.9} y1={y} y2={y} stroke="#d5dae1" strokeWidth={0.35} />
          ),
      )}
      {[2, 4, 6, 8, 11, 14, 16, 18].map((fret) => {
        const [above, below] = [frets[fret - 1], frets[fret]];
        if (below === undefined) return null;
        if (markShape === "dot") return <circle key={fret} cy={(above + below) / 2} r={0.5} fill={marks} />;
        const shape =
          markShape === "triangle"
            ? `M-1.8 ${above + 0.3}L1.8 ${below - 0.3}H-1.8Z`
            : `M-1.6 ${above + 0.5}H1.6L1.1 ${below - 0.5}H-1.1Z`;
        return <path key={fret} d={shape} fill={marks} />;
      })}
      <rect x={-1.9} y={top - 0.4} width={3.8} height={0.8} fill="#fdfbf4" />
      {Array.from({ length: strings }, (_, i) => {
        const x = (i / (strings - 1) - 0.5) * spread;
        return (
          <line key={i} x1={x * 1.25} y1={bridgeY} x2={x} y2={top} stroke="#eef1f5" strokeWidth={0.22} />
        );
      })}
    </g>
  );
}

/** Tripod guitar stand, drawn behind the guitar. The arms hold the body from below. */
export function GuitarStand({ y }: { y: number }) {
  return (
    <g>
      {[-1, 1].map((side) => (
        <g key={side}>
          <path
            d={`M0 ${y - 20}L${side * 19} ${y + 7}`}
            stroke="#15181c"
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          <path
            d={`M0 ${y - 20}L${side * 19} ${y + 7}`}
            stroke="#6b7482"
            strokeWidth={0.7}
            strokeLinecap="round"
          />
          <circle cx={side * 19} cy={y + 7} r={1.9} fill="#0b0d10" />
        </g>
      ))}
    </g>
  );
}

/** Padded rests in front of the body. */
export function GuitarStandRests({ y, reach = 9 }: { y: number; reach?: number }) {
  return (
    <g>
      {[-reach, reach].map((x) => (
        <g key={x}>
          <rect x={x - 1.6} y={y - 3} width={3.2} height={6.4} rx={1.6} fill="#15181c" />
          <rect x={x - 0.9} y={y - 2.2} width={0.8} height={4} rx={0.4} fill="#6b7482" />
        </g>
      ))}
      <path d={`M${-reach} ${y + 2.6}H${reach}`} stroke="#15181c" strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}
