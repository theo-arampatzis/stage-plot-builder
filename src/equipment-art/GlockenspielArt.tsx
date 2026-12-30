import { useId } from "react";
import { Mallets } from "./MalletKeyboard";
import { getMalletRows } from "./mallets";
import { Shade } from "./Shade";

const { naturals, sharps, pitch } = getMalletRows({ naturals: 18, first: "G", width: 68, naturalLength: [22, 10], sharpLength: [18, 9] });

/** Glockenspiel with its mallets. The player is at the top. */
export default function GlockenspielArt() {
  const id = useId();

  return (
    <g>
      <defs><Shade id={`${id}bar`} colors={["#e9ebec", "#cfd3d5", "#dfe2e3", "#b9bec2"]} down /></defs>
      <path d="M-35 -8L38 -20V22L-35 12Z" transform="translate(1.4 2.6)" fill="#0b1220" opacity={0.26} />
      <g stroke="#1b1a1c" strokeLinejoin="round">
        <path d="M-36.4 -8.4L37.4 -18.4V18L-36.4 9.4Z" fill="none" strokeWidth={3} />
        <path d="M-36.4 -3.4L37.4 -4.6M-36.4 2L37.4 2.6M-33 -8V9M12 -14V14M35 -18V17" strokeWidth={2.8} />
        <path d="M-36.4 -9.2L37.4 -19.2" stroke="#4a4950" strokeWidth={0.5} />
      </g>
      {naturals.map(({ x, length }) => (
        <g key={x}>
          <rect x={x - pitch * 0.42} y={-length} width={pitch * 0.84} height={length - 0.6} rx={0.4} fill={`url(#${id}bar)`} stroke="#8b9197" strokeWidth={0.3} />
          {[-length * 0.8, -length * 0.22].map((y) => <circle key={y} cx={x} cy={y} r={0.55} fill="#f8fafc" stroke="#3a414b" strokeWidth={0.3} />)}
        </g>
      ))}
      {sharps.map(({ x, length }) => (
        <g key={x}>
          <rect x={x - pitch * 0.36} y={0.4} width={pitch * 0.9} height={length + 0.5} rx={0.4} fill="#0b1220" opacity={0.3} />
          <rect x={x - pitch * 0.42} y={-0.4} width={pitch * 0.84} height={length} rx={0.4} fill={`url(#${id}bar)`} stroke="#8b9197" strokeWidth={0.3} />
          {[length * 0.2, length * 0.76].map((y) => <circle key={y} cx={x} cy={y} r={0.55} fill="#f8fafc" stroke="#3a414b" strokeWidth={0.3} />)}
        </g>
      ))}
      <Mallets x={-8} y={-21} length={34} stick="#26262a" ball="#1b1b1f" r={1.8} />
    </g>
  );
}
