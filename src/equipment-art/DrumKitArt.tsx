import { useId } from "react";

type PartProps = { id: string; x: number; y: number; r: number };

const angles = (count: number) => Array.from({ length: count }, (_, i) => (360 / count) * i);

function StandLegs({ x, y, r, turn = 0 }: Omit<PartProps, "id"> & { turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      {angles(3).map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <line y2={-r} stroke="#5d6673" strokeWidth={2.4} strokeLinecap="round" />
          <line y2={-r} stroke="#dfe4ea" strokeWidth={0.9} strokeLinecap="round" />
          <rect x={-1.8} y={-r - 2} width={3.6} height={4} rx={1.4} fill="#1f2329" />
        </g>
      ))}
    </g>
  );
}

function Drum({ id, x, y, r, lugs = 6 }: PartProps & { lugs?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={1} cy={2} r={r + 1.6} fill="#0b1220" opacity={0.28} />
      {angles(lugs).map((angle) => (
        <g key={angle} transform={`rotate(${angle + 15})`}>
          <rect x={-1.5} y={-r - 2} width={3} height={5} rx={1} fill="#8d97a5" />
          <circle cy={-r - 0.2} r={0.8} fill="#f8fafc" />
        </g>
      ))}
      <circle r={r + 0.4} fill={`url(#${id}wood)`} />
      <circle r={r - 1} fill="none" stroke={`url(#${id}chrome)`} strokeWidth={2} />
      <circle r={r - 2} fill={`url(#${id}head)`} stroke="#8b93a0" strokeWidth={0.4} />
      <circle r={r - 4} fill="none" stroke="#cfd3d8" strokeWidth={0.35} />
      <circle cx={r * 0.08} cy={r * 0.1} r={r * 0.3} fill="#b9b4a8" opacity={0.18} />
    </g>
  );
}

function Cymbal({ id, x, y, r, turn = 0 }: PartProps & { turn?: number }) {
  const wedge = `M0 0L${-r * 0.34} ${-r * 0.93}A${r} ${r} 0 0 1 ${r * 0.2} ${-r * 0.97}Z`;

  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={1.6} cy={3} r={r} fill="#0b1220" opacity={0.25} />
      <circle r={r} fill={`url(#${id}brass)`} stroke="#80591a" strokeWidth={0.5} />
      {[0.92, 0.84, 0.76, 0.68, 0.6, 0.52, 0.44, 0.36].map((size, index) => (
        <circle
          key={size}
          r={r * size}
          fill="none"
          stroke={index % 2 ? "#fff0b8" : "#8a611c"}
          strokeWidth={0.3}
          opacity={0.55}
        />
      ))}
      <g transform={`rotate(${turn})`} fill="#fffbe6">
        <path d={wedge} opacity={0.42} />
        <path d={wedge} opacity={0.34} transform="rotate(180)" />
        <path d={wedge} opacity={0.14} transform="rotate(85)" />
        <path d={wedge} opacity={0.14} transform="rotate(265)" />
      </g>
      <circle r={r * 0.2} fill={`url(#${id}bell)`} stroke="#8a611c" strokeWidth={0.35} />
      <circle r={1.9} fill="#22262d" />
      <rect x={-2.4} y={-0.7} width={4.8} height={1.4} rx={0.7} fill="#dfe4ea" />
    </g>
  );
}

function KickDrum({ id }: { id: string }) {
  return (
    <g>
      <rect x={-28} y={2} width={59} height={47} rx={3} fill="#0b1220" opacity={0.25} />
      {[-1, 1].map((side) => (
        <g key={side}>
          <path
            d={`M${side * 26} 30L${side * 36} 43`}
            stroke="#7b8593"
            strokeWidth={2}
            strokeLinecap="round"
          />
          <circle cx={side * 36} cy={43} r={1.8} fill="#1f2329" />
        </g>
      ))}
      <rect x={-28} y={3} width={56} height={40} fill={`url(#${id}shell)`} />
      {[8, 13, 19, 26, 32, 38].map((y, index) => (
        <path
          key={y}
          d={`M-28 ${y}C-12 ${y + (index % 2 ? 2 : -2)} 8 ${y + 2} 28 ${y}`}
          fill="none"
          stroke="#4a1408"
          strokeWidth={0.4}
          opacity={0.35}
        />
      ))}
      {[-20, -7, 7, 20].map((x) => (
        <g key={x}>
          <line x1={x} y1={3} x2={x} y2={43} stroke="#d9dee5" strokeWidth={0.9} />
          <rect x={x - 1.6} y={18} width={3.2} height={10} rx={1.4} fill={`url(#${id}chrome)`} />
        </g>
      ))}
      <rect x={-29.5} y={0} width={59} height={4.5} rx={1.6} fill={`url(#${id}hoop)`} />
      <rect x={-29.5} y={42} width={59} height={4.5} rx={1.6} fill={`url(#${id}hoop)`} />
    </g>
  );
}

/** Drum kit from above, about 170 × 140 cm. The drummer sits at the top, facing the audience. */
export default function DrumKitArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}head`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#f1efe9" />
          <stop offset="1" stopColor="#d6d3cb" />
        </radialGradient>
        <linearGradient id={`${id}chrome`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8fafc" />
          <stop offset="0.35" stopColor="#8b95a3" />
          <stop offset="0.6" stopColor="#e6eaef" />
          <stop offset="1" stopColor="#667080" />
        </linearGradient>
        <linearGradient id={`${id}wood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c2552f" />
          <stop offset="1" stopColor="#64190c" />
        </linearGradient>
        <linearGradient id={`${id}shell`}>
          <stop offset="0" stopColor="#4a1208" />
          <stop offset="0.3" stopColor="#a83a1d" />
          <stop offset="0.45" stopColor="#dd7a4e" />
          <stop offset="0.6" stopColor="#a83a1d" />
          <stop offset="1" stopColor="#430f07" />
        </linearGradient>
        <linearGradient id={`${id}hoop`}>
          <stop offset="0" stopColor="#15181d" />
          <stop offset="0.45" stopColor="#5b6470" />
          <stop offset="1" stopColor="#111317" />
        </linearGradient>
        <radialGradient id={`${id}brass`} cx="45%" cy="42%" r="62%">
          <stop offset="0" stopColor="#f0c965" />
          <stop offset="0.6" stopColor="#d9a53c" />
          <stop offset="1" stopColor="#a8741f" />
        </radialGradient>
        <radialGradient id={`${id}bell`} cx="38%" cy="35%" r="70%">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="1" stopColor="#bd8628" />
        </radialGradient>
        <radialGradient id={`${id}seat`} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#535b67" />
          <stop offset="1" stopColor="#16191e" />
        </radialGradient>
      </defs>

      <StandLegs x={58} y={-24} r={24} turn={20} />
      <StandLegs x={50} y={24} r={27} turn={50} />
      <StandLegs x={-58} y={16} r={29} turn={10} />
      <StandLegs x={0} y={-52} r={21} turn={60} />
      <StandLegs x={25} y={-32} r={22} turn={35} />
      <KickDrum id={id} />

      <circle cx={1} cy={-50} r={16.5} fill="#0b1220" opacity={0.25} />
      <circle cx={0} cy={-52} r={16} fill={`url(#${id}seat)`} />
      <circle cx={0} cy={-52} r={13.6} fill="none" stroke="#7a8492" strokeWidth={0.5} strokeDasharray="1.4 1" />

      <path d="M0 6V-6M-16-4H16" stroke="#7b8593" strokeWidth={3} strokeLinecap="round" />
      <Drum id={id} x={-42} y={-24} r={21} lugs={8} />
      <Drum id={id} x={-17} y={-3} r={16.5} />
      <Drum id={id} x={17} y={-3} r={15} />
      <Drum id={id} x={27} y={-34} r={18} lugs={8} />
      <Cymbal id={id} x={58} y={-24} r={18} turn={25} />
      <Cymbal id={id} x={50} y={24} r={22} turn={-20} />
      <Cymbal id={id} x={-58} y={16} r={26} turn={40} />
    </g>
  );
}
