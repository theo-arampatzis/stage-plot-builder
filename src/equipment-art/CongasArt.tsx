import { useId } from "react";

function Conga({ id, x, y, r }: { id: string; x: number; y: number; r: number }) {
  const foot = r * 0.72;

  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-r + 3} 3H${r + 4}L${foot + 4} 33Q3 38 ${-foot + 3} 33Z`} fill="#0b1220" opacity={0.25} />
      <path
        d={`M${-r} 0C${-r - 1.6} 14 ${-foot - 1} 22 ${-foot} 30Q0 ${30 + r * 0.4} ${foot} 30C${foot + 1} 22 ${r + 1.6} 14 ${r} 0Z`}
        fill={`url(#${id}shell)`}
        stroke="#0c2f45"
        strokeWidth={0.5}
      />
      {[-0.6, -0.22, 0.22, 0.6].map((side) => (
        <path key={side} d={`M${side * r} 10C${side * r * 1.05} 18 ${side * foot} 24 ${side * foot} 32`} fill="none" stroke="#0c2f45" strokeWidth={0.4} opacity={0.6} />
      ))}
      <path d={`M${-foot - 0.4} 27.6Q0 ${28 + r * 0.38} ${foot + 0.4} 27.6L${foot} 30.4Q0 ${31 + r * 0.38} ${-foot} 30.4Z`} fill={`url(#${id}metal)`} stroke="#6b7280" strokeWidth={0.3} />
      {[-0.82, -0.32, 0.32, 0.82].map((side) => {
        const edge = Math.sqrt(1 - side * side) * r;
        return (
          <g key={side} transform={`translate(${side * r} ${edge})`}>
            <line y1={-1} y2={8} stroke="#e6eaef" strokeWidth={1} />
            <rect x={-1.5} y={6} width={3} height={3.6} rx={0.8} fill="#aeb6c1" stroke="#59626f" strokeWidth={0.3} />
          </g>
        );
      })}
      <circle r={r + 0.8} fill={`url(#${id}metal)`} stroke="#59626f" strokeWidth={0.4} />
      <circle r={r - 1.4} fill={`url(#${id}head)`} stroke="#93784f" strokeWidth={0.5} />
      <circle cx={1} cy={-1.6} r={r * 0.5} fill="#a98556" opacity={0.16} />
    </g>
  );
}

/** A pair of congas, about 66 cm wide. Seen from above and slightly in front, with the player at the top. */
export default function CongasArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}shell`}>
          <stop offset="0" stopColor="#0f3d5c" />
          <stop offset="0.35" stopColor="#3b93c4" />
          <stop offset="0.6" stopColor="#1d6a97" />
          <stop offset="1" stopColor="#0b2c43" />
        </linearGradient>
        <linearGradient id={`${id}metal`}>
          <stop offset="0" stopColor="#8b95a3" />
          <stop offset="0.35" stopColor="#f8fafc" />
          <stop offset="1" stopColor="#7b8593" />
        </linearGradient>
        <radialGradient id={`${id}head`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#fbf1da" />
          <stop offset="1" stopColor="#d9bd8d" />
        </radialGradient>
      </defs>
      <path d="M-14 6H14" stroke="#59626f" strokeWidth={3} />
      <Conga id={id} x={-17} y={-9} r={15.4} />
      <Conga id={id} x={17} y={-9} r={14} />
    </g>
  );
}
