import { chrome, type DrumFinish, type Stops } from "./drumFinish";

// Shared by the drum kits. They are seen from high up in front, so the skins are round and part of each shell shows.

type Place = { id: string; x: number; y: number };

const angles = (count: number) => Array.from({ length: count }, (_, i) => (360 / count) * i);

const stopsOf = (stops: Stops) => stops.map(([offset, color]) => <stop key={offset} offset={offset} stopColor={color} />);

export function DrumDefs({ id, finish }: { id: string; finish: DrumFinish }) {
  const [light, middle, dark] = finish.cymbal;

  return (
    <defs>
      <linearGradient id={`${id}shell`}>{stopsOf(finish.shell)}</linearGradient>
      <linearGradient id={`${id}hoop`}>{stopsOf(finish.hoop)}</linearGradient>
      <linearGradient id={`${id}kick-hoop`}>{stopsOf(finish.kickHoop)}</linearGradient>
      <linearGradient id={`${id}chrome`}>{stopsOf(chrome)}</linearGradient>
      <radialGradient id={`${id}head`} cx="40%" cy="35%" r="75%">
        {stopsOf([[0, "#ffffff"], [0.7, "#f3f1ec"], [1, "#d3d0c8"]])}
      </radialGradient>
      <linearGradient id={`${id}kick-skin`} x2="0.3" y2="1">
        {stopsOf([[0, finish.kickSkin[0]], [1, finish.kickSkin[1]]])}
      </linearGradient>
      <radialGradient id={`${id}cymbal`} cx="45%" cy="42%" r="62%">
        {stopsOf([[0, light], [0.6, middle], [1, dark]])}
      </radialGradient>
      <radialGradient id={`${id}seat`} cx="40%" cy="35%" r="70%">
        {stopsOf([[0, "#535b67"], [1, "#16191e"]])}
      </radialGradient>
    </defs>
  );
}

/** Three legs, each made of two bars, like the stands of cymbals. */
export function StandLegs({ x, y, r, turn = 0, stand }: Omit<Place, "id"> & { r: number; turn?: number; stand: DrumFinish["stand"] }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      {angles(3).map((angle) => (
        <g key={angle} transform={`rotate(${angle})`} strokeLinecap="round">
          <path d={`M-1.1 0L-0.5 ${-r}M1.1 0L0.5 ${-r}`} stroke={stand.edge} strokeWidth={1.7} />
          <path d={`M-1.3 0L-0.7 ${-r}M0.9 0L0.3 ${-r}`} stroke={stand.shine} strokeWidth={0.5} />
          <rect x={-1.9} y={-r - 2.4} width={3.8} height={5} rx={1.5} fill="#15181c" />
        </g>
      ))}
    </g>
  );
}

export function Throne({ id, y, stand }: Omit<Place, "x"> & { stand: DrumFinish["stand"] }) {
  return (
    <g>
      <StandLegs x={0} y={y} r={20} turn={60} stand={stand} />
      <circle cx={1.2} cy={y + 2} r={16.4} fill="#0b1220" opacity={0.25} />
      <circle cy={y} r={16} fill={`url(#${id}seat)`} />
      <circle cy={y} r={13.6} fill="none" stroke="#7a8492" strokeWidth={0.5} strokeDasharray="1.4 1" />
    </g>
  );
}

type DrumProps = Place & {
  r: number;
  /** How much of the shell shows under the skin. */
  depth: number;
  lugs?: number;
  /** A stripe of another wood around the shell. */
  stripe?: string;
  /** Overrides the finish of the kit, for a snare drum of another material. */
  shell?: string;
  legs?: boolean;
};

export function Drum({ id, x, y, r, depth, lugs = 6, stripe, shell = `url(#${id}shell)`, legs }: DrumProps) {
  const wall = (from: number, to: number, side = r) =>
    `M${-side} ${from}V${to}A${side} ${side} 0 0 0 ${side} ${to}V${from}A${side} ${side} 0 0 1 ${-side} ${from}Z`;
  // The lugs on the side that faces the audience.
  const front = angles(lugs * 2).filter((_, i) => i % 2).map((angle) => (angle * Math.PI) / 180).filter((angle) => Math.sin(angle) > 0.2);

  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={1.6} cy={depth + 2.4} r={r + 0.8} fill="#0b1220" opacity={0.28} />
      {legs && [28, 90, 152].map((angle) => {
        const [cos, sin] = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)];
        return (
          <g key={angle} strokeLinecap="round">
            <path d={`M${cos * r} ${sin * r + depth - 5}l${cos * 2.4} 3v7`} fill="none" stroke="#59626f" strokeWidth={1.6} />
            <rect x={cos * (r + 2.4) - 1.5} y={sin * r + depth + 3.4} width={3} height={4} rx={1.2} fill="#15181c" />
          </g>
        );
      })}
      <path d={wall(0, depth)} fill={shell} />
      {stripe && <path d={wall(0, depth * 0.52)} fill={stripe} />}
      <path d={wall(1.4, 3)} fill="#0b1220" opacity={0.22} />
      <path d={wall(depth - 1.2, depth + 0.8, r + 0.5)} fill={`url(#${id}hoop)`} stroke="#0b1220" strokeOpacity={0.35} strokeWidth={0.2} />
      {front.map((angle) => {
        const [left, top] = [Math.cos(angle) * (r + 0.3), Math.sin(angle) * (r + 0.3)];
        return (
          <g key={angle}>
            <path d={`M${left} ${top}v${depth}`} stroke="#d9dee5" strokeWidth={0.5} />
            <rect x={left - 1.1} y={top + depth / 2 - 1.7} width={2.2} height={3.6} rx={0.9} fill={`url(#${id}chrome)`} stroke="#3a414b" strokeWidth={0.2} />
          </g>
        );
      })}
      <circle r={r + 0.9} fill={`url(#${id}hoop)`} stroke="#0b1220" strokeOpacity={0.45} strokeWidth={0.3} />
      {angles(lugs).map((angle) => (
        <circle key={angle} transform={`rotate(${angle + 180 / lugs})`} cx={r + 0.1} r={0.75} fill="#f8fafc" stroke="#3a414b" strokeWidth={0.3} />
      ))}
      <circle r={r - 1} fill={`url(#${id}head)`} stroke="#6b7480" strokeWidth={0.4} />
      <circle r={r - 2.6} fill="none" stroke="#cfd3d8" strokeWidth={0.35} />
      <circle cx={r * 0.08} cy={r * 0.1} r={r * 0.3} fill="#b9b4a8" opacity={0.16} />
    </g>
  );
}

type KickProps = Place & { r: number; length: number; turn?: number; stripe?: string; port?: string; feet: string };

/** The bass drum lies on its side, with its front skin towards the audience. `y` is the end near the drummer. */
export function KickDrum({ id, x, y, r, length, turn = 0, stripe, port, feet }: KickProps) {
  const curve = r * 0.5;
  const across = [-0.72, -0.26, 0.26, 0.72];

  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d={`M${-r} 0V${length}A${r} ${curve} 0 0 0 ${r} ${length}V0Z`} transform="translate(2.4 4)" fill="#0b1220" opacity={0.25} />
      {[-1, 1].map((side) => (
        <g key={side}>
          <path d={`M${side * (r - 2)} ${length - 14}L${side * (r + 8)} ${length + 3}`} stroke="#59626f" strokeWidth={2.2} strokeLinecap="round" />
          <path d={`M${side * (r - 2)} ${length - 14.4}L${side * (r + 8)} ${length + 2.6}`} stroke={feet} strokeWidth={0.8} strokeLinecap="round" />
          <circle cx={side * (r + 8.2)} cy={length + 3.6} r={2} fill="#15181c" />
        </g>
      ))}
      {/* The shell, with its round top end. */}
      <path d={`M${-r} 0A${r} ${curve} 0 0 1 ${r} 0V${length}H${-r}Z`} fill={`url(#${id}shell)`} />
      {stripe && <path d={`M${-r} ${length * 0.1}C${-r * 0.3} ${length * 0.2} ${r * 0.2} ${length * 0.5} ${r} ${length * 0.42}V0H${-r}Z`} fill={stripe} />}
      <path d={`M${-r - 1} 0A${r + 1} ${curve} 0 0 1 ${r + 1} 0V3.4A${r + 1} ${curve} 0 0 0 ${-r - 1} 3.4Z`} fill={`url(#${id}kick-hoop)`} stroke="#0b1220" strokeOpacity={0.4} strokeWidth={0.3} />
      {across.map((part) => {
        const drop = curve * Math.sqrt(1 - part * part);
        return (
          <g key={part}>
            <path d={`M${part * r} ${2 - drop}V${length - drop}`} stroke="#dfe4ea" strokeWidth={0.6} />
            <rect x={part * r - 1.3} y={length * 0.68 - drop} width={2.6} height={5.4} rx={1.1} fill={`url(#${id}chrome)`} stroke="#3a414b" strokeWidth={0.25} />
          </g>
        );
      })}
      <ellipse cy={length - 2.6} rx={r + 1} ry={curve + 0.8} fill="#0b1220" opacity={0.3} />
      <ellipse cy={length} rx={r + 1.2} ry={curve + 1} fill={`url(#${id}kick-hoop)`} stroke="#0b1220" strokeOpacity={0.5} strokeWidth={0.4} />
      <ellipse cy={length + 0.3} rx={r - 1.3} ry={curve - 0.6} fill={`url(#${id}kick-skin)`} stroke="#4b5563" strokeWidth={0.35} />
      {port && <ellipse cx={-Math.sign(turn) * r * 0.5} cy={length + curve * 0.4} rx={r * 0.17} ry={curve * 0.17} fill={port} />}
      {across.map((part) => (
        <rect key={part} x={part * r - 1.1} y={length - curve * Math.sqrt(1 - part * part) - 2} width={2.2} height={3.4} rx={0.8} fill={`url(#${id}chrome)`} stroke="#3a414b" strokeWidth={0.25} />
      ))}
    </g>
  );
}

type CymbalProps = Place & { r: number; turn?: number; holes?: boolean; darkBell?: boolean; china?: boolean };

export function Cymbal({ id, x, y, r, turn = 0, holes, darkBell, china }: CymbalProps) {
  const wedge = `M0 0L${-r * 0.34} ${-r * 0.93}A${r} ${r} 0 0 1 ${r * 0.2} ${-r * 0.97}Z`;

  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={1.8} cy={3.4} r={r} fill="#0b1220" opacity={0.25} />
      <circle r={r} fill={`url(#${id}cymbal)`} stroke="#5f4a22" strokeWidth={0.45} />
      {[0.93, 0.85, 0.77, 0.69, 0.61, 0.53, 0.45, 0.37].map((size, i) => (
        <circle key={size} r={r * size} fill="none" stroke={i % 2 ? "#fff6d2" : "#77592a"} strokeWidth={0.28} opacity={0.5} />
      ))}
      {china && (
        <g fill="none">
          <circle r={r * 0.5} stroke="#b5702a" strokeWidth={r * 0.5} opacity={0.35} />
          <circle r={r * 0.8} stroke="#5c3f16" strokeWidth={1.1} opacity={0.65} />
        </g>
      )}
      <g transform={`rotate(${turn})`} fill="#fffdf0">
        <path d={wedge} opacity={0.42} />
        <path d={wedge} opacity={0.34} transform="rotate(180)" />
        <path d={wedge} opacity={0.14} transform="rotate(85)" />
        <path d={wedge} opacity={0.14} transform="rotate(265)" />
      </g>
      {holes && angles(6).map((angle) => (
        <circle key={angle} transform={`rotate(${angle + 12})`} cx={r * 0.62} r={r * 0.1} fill="#3b3f46" stroke="#fff3c4" strokeWidth={0.3} />
      ))}
      <circle r={r * 0.2 + 0.4} fill={darkBell ? "#3a352c" : `url(#${id}cymbal)`} stroke="#5f4a22" strokeWidth={0.4} />
      <circle r={1.8} fill="#1b1e23" />
      <rect x={-2.2} y={-0.6} width={4.4} height={1.2} rx={0.6} fill="#dfe4ea" transform={`rotate(${turn})`} />
    </g>
  );
}
