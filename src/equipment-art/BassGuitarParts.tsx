type BassTunerProps = { x: number; y: number; side: -1 | 1; metal?: string };

/** Tuning peg at the edge of the headstock, with the post that its string winds on. */
export function BassTuner({ x, y, side, metal = "#e5e7eb" }: BassTunerProps) {
  return (
    <g>
      <rect x={side * (x + 1.4) - 1.3} y={y - 0.35} width={2.6} height={0.7} fill="#9aa3b0" />
      <circle cx={side * (x + 3.4)} cy={y} r={1.3} fill={metal} stroke="#5b6470" strokeWidth={0.3} />
    </g>
  );
}

/** Straight pickup, as wide as all the strings. */
export function BassPickup({ y, height, fill, stroke }: { y: number; height: number; fill: string; stroke: string }) {
  return <rect x={-5.2} y={y} width={10.4} height={height} rx={0.8} fill={fill} stroke={stroke} strokeWidth={0.35} />;
}

type PegsProps = { at: [x: number, y: number][]; posts: [x: number, y: number][]; metal: string };

/** Tuning pegs beside the headstock. Each one is on the side of its post. */
export function BassPegs({ at, posts, metal }: PegsProps) {
  return at.map(([x, y], i) => (
    <g key={`${x} ${y}`}>
      <path d={`M${x} ${y}L${posts[i][0]} ${posts[i][1]}`} stroke="#8b95a3" strokeWidth={0.7} />
      <ellipse cx={x} cy={y} rx={1.5} ry={1.75} fill={metal} stroke="#4b5563" strokeWidth={0.3} />
      <path d={`M${x} ${y - 0.9}v1.8`} stroke="#4b5563" strokeWidth={0.25} opacity={0.6} />
    </g>
  ));
}

/** Posts that the strings wind on. */
export function BassPosts({ at, metal = "#e5e7eb" }: { at: [x: number, y: number][]; metal?: string }) {
  return at.map(([x, y]) => (
    <g key={`${x} ${y}`}>
      <circle cx={x} cy={y} r={0.95} fill={metal} stroke="#4b5563" strokeWidth={0.25} />
      <circle cx={x} cy={y} r={0.4} fill="#4b5563" />
    </g>
  ));
}

export function BassKnobs({ at, fill, stroke }: { at: [x: number, y: number, r: number][]; fill: string; stroke: string }) {
  return at.map(([x, y, r]) => (
    <g key={`${x} ${y}`}>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={0.3} />
      <circle cx={x - r * 0.2} cy={y - r * 0.2} r={r * 0.5} fill="#ffffff" opacity={0.3} />
    </g>
  ));
}

/** Metal bridge with a saddle for each string. */
export function BassBridge({ y, height }: { y: number; height: number }) {
  return (
    <g>
      <rect x={-4.1} y={y} width={8.2} height={height} rx={0.6} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.35} />
      {[-2.7, -0.9, 0.9, 2.7].map((x) => (
        <g key={x}>
          <rect x={x - 0.65} y={y + 0.5} width={1.3} height={height - 1.6} rx={0.4} fill="#aab3bf" />
          <circle cx={x} cy={y + height - 0.6} r={0.3} fill="#4b5563" />
        </g>
      ))}
    </g>
  );
}

/** Headstock with all four tuners on the left. */
export function MapleHeadstock() {
  const posts: [number, number][] = [[-2.7, -49.6], [-1.7, -54.2], [-0.7, -58.8], [0.4, -63.4]];

  return (
    <g>
      <BassPegs at={[[-6.9, -51], [-5.9, -55.6], [-4.9, -60.2], [-3.9, -64.8]]} posts={posts} metal="#e5e9ee" />
      <path
        d="M-1.9-46C-2.2-47.4-4.6-47.2-5.3-49C-4.6-54-3-60.5-1.8-66C-1.2-68.6 1-69.2 2.6-68.6C5-67.6 5.2-64 3.6-62.6C2.6-61.6 2.2-61 2.4-59.4C2.8-56.6 4.4-54 4-51C3.6-49.4 2-48.6 1.9-46Z"
        fill="#e2ab62"
        stroke="#7c5426"
        strokeWidth={0.4}
      />
      <circle cx={0.9} cy={-54.4} r={0.6} fill="#cbd2db" stroke="#4b5563" strokeWidth={0.2} />
      <BassPosts at={posts} />
    </g>
  );
}
