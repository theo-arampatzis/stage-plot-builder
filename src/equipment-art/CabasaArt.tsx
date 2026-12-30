import { useId } from "react";
import { RoundShade, Shade } from "./Shade";

/** Cabasa, seen at an angle and larger than it is. */
export default function CabasaArt() {
  const id = useId();
  const columns = 9;

  return (
    <g>
      <defs>
        <Shade id={`${id}wood`} colors={["#f0cf97", "#dcae6e", "#c08c4c"]} down />
        <RoundShade id={`${id}bead`} colors={["#fbfaf6", "#77736b", "#1d1b18"]} />
      </defs>
      <path d="M-17 -5.6L-7 -4.4Q-4 -13 2 -12H11Q19 -8 18 2Q17 13 10 13H-2Q-7 10 -8 1.4L-16 0Z" transform="translate(1.6 2.6)" fill="#0b1220" opacity={0.26} />
      <path d="M-7 -4.4L-13.6 -5.8Q-18 -6 -18 -3Q-18 0.4 -14 0.6L-7 1.4Z" fill={`url(#${id}wood)`} stroke="#8a5f2c" strokeWidth={0.4} />
      <ellipse cx={-1.6} cy={-1.2} rx={7} ry={11.8} fill={`url(#${id}wood)`} stroke="#8a5f2c" strokeWidth={0.4} />
      <path d="M-0.6 -12A6.4 11 0 0 0 -0.6 10L9 12V-10.4Z" fill="#24221f" />
      {Array.from({ length: columns }, (_, column) =>
        Array.from({ length: 15 }, (_, i) => {
          const part = column / (columns - 1);
          const angle = ((100 + (i + (column % 2) / 2) * 11) * Math.PI) / 180;
          return (
            <circle
              key={`${column} ${i}`}
              cx={-0.6 + part * 9 + Math.cos(angle) * 6.3}
              cy={-1 + part * 1.8 + Math.sin(angle) * 10.9}
              r={0.82}
              fill={`url(#${id}bead)`}
            />
          );
        }),
      )}
      <ellipse cx={9.6} cy={0.8} rx={8} ry={12.4} fill="#a5733a" />
      <ellipse cx={10.2} cy={0.8} rx={7.9} ry={12.3} fill={`url(#${id}wood)`} stroke="#8a5f2c" strokeWidth={0.35} />
      <g fill="none" stroke="#b47d3e" strokeWidth={0.4} opacity={0.7}>
        <path d="M5 -8L15 9M7.6 -10L17 5M3.4 -4L12 11.6M11 -10.8L17.6 0M2.8 2L8 11.6" />
      </g>
      <ellipse cx={10.4} cy={0.8} rx={5} ry={7.8} fill="none" stroke="#2f2012" strokeWidth={0.4} />
      <ellipse cx={10.4} cy={0.8} rx={1.1} ry={1.7} fill="#8b95a3" stroke="#7a4e20" strokeWidth={0.5} />
    </g>
  );
}
