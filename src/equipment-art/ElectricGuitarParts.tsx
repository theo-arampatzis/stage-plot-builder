/** Headstock with all six tuners on one side. */
export function InlineHeadstock({ fill, stroke }: { fill: string; stroke: string }) {
  return (
    <g>
      <path d="M-2-35C-2.4-37-4-38.4-4.2-41L-4-47.4C-3.6-49.6-1-50 .8-49C2.6-48 2.6-46 1.8-44.4C1-42.6 2-38 2-35Z" fill={fill} stroke={stroke} strokeWidth={0.4} />
      {[-38.2, -40.1, -42, -43.9, -45.8, -47.6].map((y, i) => (
        <g key={y}>
          <rect x={i === 0 ? -6 : -6.7} y={y - 0.6} width={2.4} height={1.2} rx={0.6} fill="#e5e7eb" stroke="#6b7280" strokeWidth={0.2} />
          <circle cx={-2.4} cy={y} r={0.5} fill="#cbd2db" />
        </g>
      ))}
    </g>
  );
}

/** Headstock with three tuners on each side. */
export function Headstock({ metal = "#e5e7eb" }: { metal?: string }) {
  return (
    <g>
      {[-1, 1].map((side) =>
        [-39.4, -42.6, -45.8].map((y) => (
          <rect key={`${side} ${y}`} x={side * 5.4 - 1.5} y={y - 0.8} width={3} height={1.6} rx={0.8} fill={metal} stroke="#5b6470" strokeWidth={0.25} />
        )),
      )}
      <path d="M-2-35L-3.8-38.4L-4.4-47.4Q-2.2-48.4 0-50Q2.2-48.4 4.4-47.4L3.8-38.4L2-35Z" fill="#1b1e23" stroke="#0b0d10" strokeWidth={0.4} />
      <path d="M-3.4-46.8Q-1.8-47.6 0-48.8" fill="none" stroke="#8b95a3" strokeWidth={0.35} strokeLinecap="round" />
      {[-1, 1].map((side) =>
        [-39.4, -42.6, -45.8].map((y) => <circle key={`${side} ${y}`} cx={side * 2.4} cy={y} r={0.55} fill="#dfe4ea" />),
      )}
    </g>
  );
}

export function Humbucker({ y, metal }: { y: number; metal: string }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x={-4.9} y={-2.6} width={9.8} height={5.2} rx={0.8} fill="#15181c" />
      <rect x={-4.2} y={-1.9} width={8.4} height={3.8} rx={0.7} fill={metal} stroke="#5b6470" strokeWidth={0.25} />
      {[-3, -1.8, -0.6, 0.6, 1.8, 3].map((x) => (
        <circle key={x} cx={x} cy={0.8} r={0.35} fill="#343a43" />
      ))}
    </g>
  );
}

/** Bridge, and the piece that holds the ends of the strings. */
export function TuneBridge({ y, metal }: { y: number; metal: string }) {
  return (
    <g fill={metal} stroke="#5b6470" strokeWidth={0.3}>
      <rect x={-4.4} y={y} width={8.8} height={1.6} rx={0.7} />
      <rect x={-4.8} y={y + 3.6} width={9.6} height={1.8} rx={0.9} />
    </g>
  );
}

export function Knobs({ at, fill, stroke }: { at: [number, number][]; fill: string; stroke: string }) {
  return at.map(([x, y]) => (
    <g key={`${x} ${y}`}>
      <circle cx={x} cy={y} r={1.45} fill={fill} stroke={stroke} strokeWidth={0.35} />
      <path d={`M${x} ${y}v-1.1`} stroke={stroke} strokeWidth={0.35} />
    </g>
  ));
}
