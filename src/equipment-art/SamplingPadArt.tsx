import { useId } from "react";
import { StandLegs } from "./DrumParts";

const columns = [-11.1, 0.1, 11.2];
const lights = [
  ["#ff4d57", "#4be36b", "#3b82f6"],
  ["#33d6e0", "#c46bff", "#f2ee5a"],
  ["#ff9440", "#ff5fb7", "#2fe0b0"],
];

/** Sampling pad on a stand. The player stands at the top, next to the buttons. */
export default function SamplingPadArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}pad`} x2="1" y2="1">
          <stop offset="0" stopColor="#353b48" />
          <stop offset="1" stopColor="#1f232b" />
        </linearGradient>
        <linearGradient id={`${id}side`}>
          <stop offset="0" stopColor="#4a5264" />
          <stop offset="0.05" stopColor="#1a1d24" />
          <stop offset="0.95" stopColor="#1a1d24" />
          <stop offset="1" stopColor="#4a5264" />
        </linearGradient>
        <linearGradient id={`${id}screen`} x2="0" y2="1">
          <stop offset="0" stopColor="#123048" />
          <stop offset="1" stopColor="#0a1622" />
        </linearGradient>
      </defs>
      <StandLegs x={0} y={2} r={29} turn={60} stand={{ edge: "#1b1e23", shine: "#59626f" }} />
      <g transform="rotate(180) scale(1.25)">
        <rect x={-19.2} y={-18.5} width={36.4} height={33.8} rx={1.2} fill="#0b1220" opacity={0.28} />
        <rect x={-18.2} y={-16.9} width={36.4} height={33.8} rx={1.2} fill={`url(#${id}side)`} stroke="#0b0d10" strokeWidth={0.3} />
        <rect x={-16.9} y={-16.8} width={33.8} height={24} fill="#14171d" />
        {columns.map((x, column) => (
          <g key={x}>
            <rect x={x - 5.2} y={-16.6} width={10.4} height={2.4} rx={0.3} fill={`url(#${id}pad)`} />
            {[-13.4, -3.3].map((y) => (
              <rect key={y} x={x - 5.2} y={y} width={10.4} height={9.3} rx={0.4} fill={`url(#${id}pad)`} stroke="#4b5364" strokeWidth={0.18} />
            ))}
            {[-13.8, -3.7, 6.5].map((y, row) => (
              <g key={y} fill={lights[row][column]}>
                <ellipse cx={x} cy={y} rx={4.6} ry={0.6} opacity={0.3} />
                <ellipse cx={x} cy={y} rx={3.4} ry={0.26} />
              </g>
            ))}
          </g>
        ))}
        {[-5.45, 5.65].map((x) => (
          <path key={x} d={`M${x} -11V-6.6M${x} -1V3.6`} stroke="#d5dcea" strokeWidth={0.42} />
        ))}
        <rect x={-16.9} y={7.4} width={33.8} height={9.4} fill="#06070a" />
        <rect x={-4.7} y={8.7} width={9.6} height={5.6} rx={0.2} fill={`url(#${id}screen)`} stroke="#3a4454" strokeWidth={0.2} />
        <rect x={-4.4} y={9} width={1.4} height={0.9} fill="#6cc7ea" />
        <path d="M-4.3 10.7H0.6" stroke="#f8fafc" strokeWidth={0.6} />
        {lights.map((row, y) => row.map((color, x) => (
          <rect key={color} x={-4.4 + x * 3.05} y={11.6 + y * 0.8} width={2.8} height={0.55} fill={color} opacity={0.75} />
        )))}
        {[-4, -2.4, -0.8, 0.8, 2.4, 4].map((x) => <rect key={x} x={x - 0.4} y={15.4} width={0.9} height={0.4} fill="#cbd2db" />)}
        {[[-14.1, 10.1, 0.65], [-11.7, 10.1, 0.65], [-9.3, 10.1, 0.65], [-14, 13.5, 0.95], [-10.1, 13.5, 0.95], [-7.2, 13.5, 0.95]].map(([x, y, r]) => (
          <g key={`${x} ${y}`}>
            <circle cx={x} cy={y} r={r} fill="#7b8593" stroke="#2a2f36" strokeWidth={0.25} />
            <path d={`M${x} ${y}V${y - r}`} stroke="#ffffff" strokeWidth={0.25} />
          </g>
        ))}
        <circle cx={12.6} cy={9.9} r={1.2} fill="#4b5563" stroke="#f1f4f7" strokeWidth={0.35} />
        <path d="M7.6 11.2H9M7.6 12.7H9M7.6 14.1H9M10.6 12.8H11.4M13.8 12.8H14.6M12.6 11.7V12.2M12.6 13.3V13.8" stroke="#aeb6c1" strokeWidth={0.4} />
        <path d="M7.5 15.6H9M10.8 15.6H11.8M13.4 15.6H14.4M13.9 15.1V16.1" stroke="#ffffff" strokeWidth={0.5} />
      </g>
    </g>
  );
}
