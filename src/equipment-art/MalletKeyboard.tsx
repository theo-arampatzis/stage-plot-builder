import { getMalletRows } from "./mallets";
import { Shade } from "./Shade";

type MalletKeyboardProps = {
  id: string;
  rows: ReturnType<typeof getMalletRows>;
  width: number;
  /** Depth of the frame at the low and the high end, on each side of the middle. */
  back: [low: number, high: number];
  front: [low: number, high: number];
  bar: string[];
  barEdge: string;
  wood: string[];
  woodEdge: string;
  tube: string[];
  /** How far the lowest tube reaches under the rail. */
  tubes: number;
};

/** Large instrument with bars and tubes, on wheels. The tubes show under the rail that faces the audience. */
export function MalletKeyboard({ id, rows, width, back, front, bar, barEdge, wood, woodEdge, tube, tubes }: MalletKeyboardProps) {
  const right = width / 2 + 3;
  const { naturals, sharps, pitch } = rows;
  const rail = 6.5;
  const frontAt = (x: number) => front[1] + ((x + right) / (2 * right)) * (front[0] - front[1]);
  const count = naturals.length;

  return (
    <g>
      <defs>
        <Shade id={`${id}bar`} colors={bar} down />
        <Shade id={`${id}wood`} colors={wood} />
        <Shade id={`${id}tube`} colors={tube} />
      </defs>
      <path d={`M${-right} ${-back[1] + 3}L${right + 5} ${-back[0] + 3}V${front[0] + 13}L${-right + 3} ${front[1] + 13}Z`} fill="#0b1220" opacity={0.24} />
      {[-1, 1].map((side) => {
        const x = side * (right + 1);
        const [top, bottom] = side > 0 ? [-back[0], front[0]] : [-back[1], front[1]];
        return (
          <g key={side}>
            <path d={`M${x} ${top - 3}V${bottom + 13}`} stroke={woodEdge} strokeWidth={5.4} />
            {[top - 4, bottom + 14].map((y) => (
              <g key={y}>
                <rect x={x - 2} y={y - 3.4} width={4} height={6.8} rx={1.6} fill="#17191d" />
                <circle cx={x} cy={y} r={1} fill="#9aa3b0" />
              </g>
            ))}
          </g>
        );
      })}
      {naturals.map(({ x }, i) => {
        const long = 2.5 + tubes * (1 - i / (count - 1)) ** 1.3;
        const y = frontAt(x) + rail - 0.5;
        return (
          <path key={x} d={`M${x - pitch * 0.38} ${y}V${y + long}A${pitch * 0.38} ${pitch * 0.2} 0 0 0 ${x + pitch * 0.38} ${y + long}V${y}Z`} fill={`url(#${id}tube)`} stroke="#4b4334" strokeWidth={0.25} />
        );
      })}
      <path d={`M${-right} ${-back[1]}L${right} ${-back[0]}V${front[0]}L${-right} ${front[1]}Z`} fill="#17120f" />
      {naturals.map(({ x, length }) => (
        <circle key={x} cx={x} cy={-length / 2} r={pitch * 0.34} fill="#4a4538" />
      ))}
      <path d={`M${-right} ${-back[1] - 3}L${right} ${-back[0] - 3}V${-back[0]}L${-right} ${-back[1]}Z`} fill={`url(#${id}wood)`} stroke={woodEdge} strokeWidth={0.4} />
      {naturals.map(({ x, length }) => (
        <g key={x}>
          <rect x={x - pitch * 0.43} y={-length} width={pitch * 0.86} height={length - 0.4} rx={0.5} fill={`url(#${id}bar)`} stroke={barEdge} strokeWidth={0.35} />
          <path d={`M${x - pitch * 0.2} ${-length + 1}V-1.6`} stroke="#ffffff" strokeWidth={pitch * 0.09} opacity={0.35} />
        </g>
      ))}
      {sharps.map(({ x, length }) => (
        <g key={x}>
          <rect x={x - pitch * 0.4} y={0.2} width={pitch * 0.92} height={length + 0.6} rx={0.5} fill="#0b1220" opacity={0.35} />
          <rect x={x - pitch * 0.43} y={-1} width={pitch * 0.86} height={length} rx={0.5} fill={`url(#${id}bar)`} stroke={barEdge} strokeWidth={0.35} />
          <path d={`M${x - pitch * 0.2} 0V${length - 2.2}`} stroke="#ffffff" strokeWidth={pitch * 0.09} opacity={0.35} />
        </g>
      ))}
      <path d={`M${-right} ${front[1]}L${right} ${front[0]}V${front[0] + rail}L${-right} ${front[1] + rail}Z`} fill={`url(#${id}wood)`} stroke={woodEdge} strokeWidth={0.5} />
      <path d={`M${-right} ${front[1] + 0.8}L${right} ${front[0] + 0.8}`} stroke="#ffffff" strokeWidth={0.5} opacity={0.35} />
      {[-1, 1].map((side) => {
        const [top, bottom] = side > 0 ? [-back[0], front[0]] : [-back[1], front[1]];
        return <rect key={side} x={side * right - 2.6} y={top - 4} width={5.2} height={bottom - top + rail + 5} rx={1.4} fill={wood[0]} stroke={woodEdge} strokeWidth={0.5} />;
      })}
    </g>
  );
}

/** Two sticks beside a small instrument. `y` is the middle of the lower one. */
export function Mallets({ x, y, length, stick, ball, r }: { x: number; y: number; length: number; stick: string; ball: string; r: number }) {
  return (
    <g strokeLinecap="round">
      {[[0, -3], [-4.4, 4]].map(([dy, turn]) => (
        <g key={dy} transform={`translate(${x} ${y + dy}) rotate(${turn})`}>
          <path d={`M${-length / 2 + 0.6} 1.2H${length / 2}`} stroke="#0b1220" strokeWidth={1.4} opacity={0.25} />
          <path d={`M${-length / 2} 0H${length / 2}`} stroke={stick} strokeWidth={1.3} />
          <path d={`M${-length / 2} -0.3H${length / 2}`} stroke="#ffffff" strokeWidth={0.3} opacity={0.5} />
          <circle cx={-length / 2} r={r} fill={ball} stroke="#0b1220" strokeOpacity={0.4} strokeWidth={0.3} />
          <circle cx={-length / 2 - r * 0.3} cy={-r * 0.35} r={r * 0.3} fill="#ffffff" opacity={0.5} />
        </g>
      ))}
    </g>
  );
}
