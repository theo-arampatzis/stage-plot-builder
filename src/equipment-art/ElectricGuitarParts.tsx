import { Pegs, Posts } from "./HardwareParts";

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

/** Headstock with six tuners on the left. */
export function SixInLineHeadstock({ shape, fill, stroke }: { shape: string; fill: string; stroke: string }) {
  const posts = [0, 1, 2, 3, 4, 5].map((i): [number, number] => [-1.8 + i * 0.48, -38.8 - i * 2.4]);

  return (
    <g>
      <Pegs at={posts.map(([x, y]) => [x - 2.7, y - 0.7])} posts={posts} metal="#e5e9ee" size={0.72} />
      <path d={shape} fill={fill} stroke={stroke} strokeWidth={0.4} />
      <Posts at={posts} size={0.68} />
    </g>
  );
}

/** Black headstock with three tuners on each side, and a curved top edge. */
export function ThreeAndThreeHeadstock({ shape, edge, metal }: { shape: string; edge: string; metal: string }) {
  const posts = [-1, 1].flatMap((side) => [-40.4, -43.8, -47.2].map((y): [number, number] => [side * 2.2, y]));

  return (
    <g>
      <Pegs at={posts.map(([x, y]) => [x * 2.8, y - 0.2])} posts={posts} metal={metal} size={0.76} />
      <path d={shape} fill="#17191d" stroke={edge} strokeWidth={0.4} />
      <path d="M0-35.8L-1-38.6H1Z" fill="#343a43" stroke="#8b95a3" strokeWidth={0.2} />
      <Posts at={posts} size={0.72} />
    </g>
  );
}

type PickupProps = { y: number; ring: string; cover: string };

/** Wide pickup with a metal cover, in a frame. */
export function CoveredPickup({ y, ring, cover }: PickupProps) {
  return (
    <g>
      <rect x={-4.5} y={y - 0.5} width={9} height={5} rx={0.5} fill={ring} stroke="#0b0d10" strokeWidth={0.2} />
      <rect x={-3.7} y={y} width={7.4} height={4} rx={0.5} fill={cover} stroke="#5b6470" strokeWidth={0.3} />
      <path d={`M-3.1 ${y + 0.6}H2.6`} stroke="#ffffff" strokeWidth={0.4} strokeLinecap="round" />
      {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((x) => (
        <circle key={x} cx={x} cy={y + 1.3} r={0.28} fill="#4b5563" />
      ))}
    </g>
  );
}

/** Bridge with six saddles, and the bar below it that holds the strings. */
export function BridgeAndTailpiece({ y }: { y: number }) {
  return (
    <g stroke="#5b6470" strokeWidth={0.3}>
      <rect x={-4.4} y={y} width={8.8} height={1.6} rx={0.7} fill="#dfe4ea" />
      {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((x) => (
        <path key={x} d={`M${x} ${y + 0.3}v1`} strokeWidth={0.4} />
      ))}
      <rect x={-4.8} y={y + 4} width={9.6} height={1.7} rx={0.8} fill="#eef1f5" />
      <circle cx={-4.3} cy={y + 4.85} r={0.75} fill="#cbd2db" />
      <circle cx={4.3} cy={y + 4.85} r={0.75} fill="#cbd2db" />
    </g>
  );
}
