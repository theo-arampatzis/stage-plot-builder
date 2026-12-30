type PegsProps = { at: [x: number, y: number][]; posts: [x: number, y: number][]; metal: string; size?: number };

/** Tuning pegs beside the headstock. Each one is on the side of its post. */
export function Pegs({ at, posts, metal, size = 1 }: PegsProps) {
  return at.map(([x, y], i) => (
    <g key={`${x} ${y}`}>
      <path d={`M${x} ${y}L${posts[i][0]} ${posts[i][1]}`} stroke="#8b95a3" strokeWidth={0.7} />
      <ellipse cx={x} cy={y} rx={1.5 * size} ry={1.75 * size} fill={metal} stroke="#4b5563" strokeWidth={0.3} />
      <path d={`M${x} ${y - 0.9 * size}v${1.8 * size}`} stroke="#4b5563" strokeWidth={0.25} opacity={0.6} />
    </g>
  ));
}

/** Posts that the strings wind on. */
export function Posts({ at, metal = "#e5e7eb", size = 1 }: { at: [x: number, y: number][]; metal?: string; size?: number }) {
  return at.map(([x, y]) => (
    <g key={`${x} ${y}`}>
      <circle cx={x} cy={y} r={0.95 * size} fill={metal} stroke="#4b5563" strokeWidth={0.25} />
      <circle cx={x} cy={y} r={0.4 * size} fill="#4b5563" />
    </g>
  ));
}

export function RoundKnobs({ at, fill, stroke }: { at: [x: number, y: number, r: number][]; fill: string; stroke: string }) {
  return at.map(([x, y, r]) => (
    <g key={`${x} ${y}`}>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={0.3} />
      <circle cx={x - r * 0.2} cy={y - r * 0.2} r={r * 0.5} fill="#ffffff" opacity={0.3} />
    </g>
  ));
}
