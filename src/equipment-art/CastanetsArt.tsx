import { useId } from "react";
import { RoundShade } from "./Shade";

const shells = [
  {
    outline: "M-8 0.4C-11.8 1 -15.2 3.8 -15.2 7.4C-15.2 11.4 -11.8 13.8 -8 13.8C-4.2 13.7 -1.6 10.8 -1.6 7.2C-1.6 4.8 -2.7 3.8 -2.2 2C-1.8 0.8 0 0.2 0 -0.6C0 -1.8 -1.4 -2 -2.7 -1.9C-3.8 -2.3 -4.8 -4.2 -5.8 -4.2C-6.9 -4.2 -6.9 -2.9 -6.9 -1.8C-7 -0.6 -7.4 0.1 -8 0.4Z",
    notch: "M-8 0.4L-6.8 3.8L-2.4 2.8",
    slot: "M-5.3 -1.9L-2.6 -0.6",
    grain: "M-13 4Q-9 8 -9 13M-11 2.4Q-6.6 6 -6.6 13M-13.8 8Q-12 10 -11 12.6M-5 5Q-3.6 8 -4.4 12",
  },
  {
    outline: "M8.6 1.4C12 2.2 14.6 4.8 14.6 8.2C14.4 12.4 10.6 15.4 7.8 15.4C3.6 15.2 0.8 12.2 0.8 9C0.8 6.2 2.6 4.8 2.6 3.2C2.6 2 1.2 1 0.8 -0.2C0.9 -1.2 2.2 -1.1 3.3 -1.2C4.8 -1.4 5.6 -2.8 6.9 -2.9C8.1 -2.8 8 -1.5 7.8 -0.7C7.8 0.6 8 1.1 8.6 1.4Z",
    notch: "M2.6 3.6L6.6 5.2L8.6 1.4",
    slot: "M3 0.3L6 -0.6",
    grain: "M3 8Q4 12 5 14M5 6.4Q6.4 10 6.6 15M8.6 4Q9.4 9 9 15M11 4.4Q12.4 8 11.4 13",
  },
];

/** Pair of castanets on a cord, larger than they are. */
export default function CastanetsArt() {
  const id = useId();

  return (
    <g>
      <defs><RoundShade id={`${id}wood`} colors={["#9a6650", "#6b3c2a", "#36190f"]} /></defs>
      {shells.map(({ outline }) => <path key={outline} d={outline} transform="translate(1.2 1.8)" fill="#0b1220" opacity={0.28} />)}
      {[{ color: "#0b0b0d", width: 1.1 }, { color: "#45454c", width: 0.3 }].map(({ color, width }) => (
        <path
          key={color}
          d="M-3.4 -2.4C-2.6 -4.6 -1.4 -6 0.4 -7.4C4 -10.4 8 -12.4 14.6 -12.6M-2.4 -2C-2.2 -4 -1.6 -5.2 0 -7M2.8 -1.4C2.4 -4 1.4 -6 -0.6 -8.4C-3 -12 -6.6 -13.6 -12.8 -15M4.8 -1.6C2.6 -4.4 0.6 -6.4 -1.6 -8.2C-4 -10 -6 -11.4 -8.8 -12.4"
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeDasharray={color === "#45454c" ? "0.5 0.5" : undefined}
          strokeLinecap="round"
        />
      ))}
      <circle cx={-0.6} cy={-7} r={1.3} fill="#0b0b0d" />
      <circle cx={2.4} cy={-8.8} r={1.1} fill="#0b0b0d" />
      {shells.map(({ outline, notch, slot, grain }) => (
        <g key={outline} fill="none" strokeLinecap="round">
          <path d={outline} fill={`url(#${id}wood)`} stroke="#230e07" strokeWidth={0.35} />
          <path d={grain} stroke="#2f150c" strokeWidth={0.25} opacity={0.7} />
          <path d={notch} stroke="#23100a" strokeWidth={0.4} />
          <path d={notch} transform="translate(0.2 0.3)" stroke="#a97660" strokeWidth={0.25} />
          <path d={slot} stroke="#0b0b0d" strokeWidth={1.3} />
        </g>
      ))}
    </g>
  );
}
