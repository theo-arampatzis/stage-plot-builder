import { useId } from "react";
import { Shade } from "./Shade";

const low = Array.from({ length: 11 }, (_, i) => ({ x: -24.6 + i * 4.5, length: 82 * 0.924 ** i }));
const high = [0, 1, 3, 4, 5, 7, 8];

/** Tubular bells in a frame on wheels, seen from the front. */
export default function TubularBellsArt() {
  const id = useId();

  return (
    <g>
      <defs><Shade id={`${id}tube`} colors={["#8a6a2c", "#f6e2a4", "#d9b562", "#7d5c22"]} /></defs>
      <path d="M-36 48H40V54H-36Z" fill="#0b1220" opacity={0.22} />
      <path d="M-27 43H29M-4 43V20M14 41L25 6" fill="none" stroke="#1b1e23" strokeWidth={1.8} />
      {high.map((i) => {
        const x = -18.4 + i * 4.5;
        return (
          <g key={i}>
            <path d={`M${x - 3} -44.6V-39Q${x} -36 ${x + 3} -39V-44.6`} fill="none" stroke="#17191d" strokeWidth={1.2} />
            <rect x={x - 1.4} y={-46} width={2.8} height={70 * 0.93 ** i} fill={`url(#${id}tube)`} stroke="#5f4517" strokeWidth={0.25} />
            <rect x={x - 1.7} y={-47} width={3.4} height={1.8} rx={0.6} fill="#f1f4f7" stroke="#6b7480" strokeWidth={0.3} />
          </g>
        );
      })}
      <rect x={-29} y={-38} width={58} height={7} rx={1} fill="#1b1e23" />
      {low.map(({ x, length }) => (
        <g key={x}>
          <rect x={x - 1.6} y={-36} width={3.2} height={length} rx={0.4} fill={`url(#${id}tube)`} stroke="#5f4517" strokeWidth={0.3} />
          <rect x={x - 1.9} y={-37} width={3.8} height={2} rx={0.6} fill="#f1f4f7" stroke="#6b7480" strokeWidth={0.3} />
        </g>
      ))}
      {[-1, 1].map((side) => (
        <g key={side}>
          <path d={`M${side * 29.5} -40V46`} stroke="#0d0f12" strokeWidth={3.2} />
          <path d={`M${side * 29.5 - 0.7} -38V44`} stroke="#59626f" strokeWidth={0.6} />
          <rect x={side * 29.5 - 2.3} y={-43} width={4.6} height={10} rx={1} fill="#17191d" stroke="#3a414b" strokeWidth={0.4} />
          {[-7, 7].map((dx) => (
            <g key={dx}>
              <path d={`M${side * 29.5} 24Q${side * 29.5 + dx * 0.2} 41 ${side * 29.5 + dx} 45`} fill="none" stroke="#17191d" strokeWidth={2.6} />
              <circle cx={side * 29.5 + dx} cy={49.4} r={3.4} fill="#22252a" stroke="#0d0f12" strokeWidth={0.4} />
              <circle cx={side * 29.5 + dx} cy={49.4} r={1.4} fill="#aeb6c1" />
            </g>
          ))}
        </g>
      ))}
      <path d="M-30.6 2H30.6V11H-30.6Z" fill="#1b1e23" stroke="#050607" strokeWidth={0.4} />
      <path d="M-27 5Q-27 4 -26 4H-9V9H-26Q-27 9 -27 8ZM27 5Q27 4 26 4H7V9H26Q27 9 27 8Z" fill="#7d5c22" opacity={0.75} />
      <path d="M-27 6.5H-9M7 6.5H27" stroke="#0d0f12" strokeWidth={1} />
      <path d="M-28 50.6Q-16 46 -4 45Q-2 48 0 52Q-14 53 -28 52Z" fill="#2a2d33" stroke="#0d0f12" strokeWidth={0.4} />
    </g>
  );
}
