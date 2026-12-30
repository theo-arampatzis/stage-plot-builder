import { useId } from "react";
import { BassPickup, BassTuner } from "./BassGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";

const body =
  "M-3 14C-5.4 13-5.6 4-9-2.6C-11-6.4-15.6-6-15.2-1.4C-14.6 5-11 10-11.4 17C-12 24-17 27-17 35C-17 44-9 47 0 47C9.6 47 17 43 16.6 34.6C16.2 28 11 25 11.4 19C11.8 14.6 15.4 11.6 15.2 6.6C14.8 2.4 10.4 2.6 8.2 7C6.4 11 5.4 13.6 3 14Z";

/** Modern bass guitar with five strings, on a stand. */
export default function FiveStringBassArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e3bd" />
          <stop offset="0.55" stopColor="#e0bd84" />
          <stop offset="1" stopColor="#a87c46" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
      </defs>
      <GuitarStand y={45} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#5e4020" strokeWidth={0.6} />
      <g clipPath={`url(#${id}clip)`} fill="none">
        <path d="M-14-6C-9 10-14 24-11 48M-9.6-4C-6 12-10 26-7.4 48M9.6 2C7 16 12 28 8.6 48M13.4 4C10 16 16 28 12.4 48" stroke="#9a6d38" strokeWidth={0.5} opacity={0.6} />
        <rect x={-4.4} y={8} width={8.8} height={40} fill="#5f3219" />
        <path d="M-2.6 8V48M2.6 8V48" stroke="#e0bd84" strokeWidth={0.7} />
      </g>
      <path d="M-13.8-2C-13 5-9.8 10-10.2 16" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.7} strokeLinecap="round" />
      <BassPickup y={21} height={4.6} fill="#15181c" stroke="#59626f" />
      <BassPickup y={30.4} height={4.6} fill="#15181c" stroke="#59626f" />
      <rect x={-4.4} y={37.6} width={8.8} height={5} rx={0.8} fill="#23272e" stroke="#0b0d10" strokeWidth={0.35} />
      {[[8.4, 29.6], [10.6, 33], [8, 36.2], [11.6, 37.6]].map(([x, y]) => (
        <circle key={y} cx={x} cy={y} r={1.35} fill="#23272e" stroke="#8b95a3" strokeWidth={0.35} />
      ))}
      {[-49.4, -53, -56.6].map((y) => (
        <BassTuner key={y} x={3} y={y} side={-1} metal="#343a43" />
      ))}
      {[-49.4, -53].map((y) => (
        <BassTuner key={y} x={2.8} y={y} side={1} metal="#343a43" />
      ))}
      <path d="M-2-46L-4-48.4L-4.8-59.4C-1.8-61.4 1-58.4 3.8-56L3.6-48.4L2-46Z" fill="#5f3219" stroke="#2b1710" strokeWidth={0.4} />
      {[
        [-2.3, -49.4],
        [-2.5, -53],
        [-2.7, -56.6],
        [1.9, -49.4],
        [1.9, -53],
      ].map(([x, y]) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r={0.8} fill="#8b95a3" stroke="#23272e" strokeWidth={0.2} />
      ))}
      <GuitarNeck bottom={19} top={-46} wood="#e0bd84" fretboard="#23272e" strings={5} bridgeY={39.6} />
      <GuitarStandRests y={46} />
    </g>
  );
}
