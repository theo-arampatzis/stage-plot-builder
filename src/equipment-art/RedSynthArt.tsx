import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, Knobs, SynthBody, SynthKeys } from "./SynthParts";
import { grid, spread } from "./synthPaths";

const sections = [[-38.6, -12.2, 11.2, 9.4], [-26.8, -12.2, 10.6, 10.2], [-15.6, -12.2, 15.2, 4.2], [-15.6, -7.6, 15.2, 5.6]];

/** 49-key red synthesizer with its controls at the left, about 87 cm wide. */
export default function RedSynthArt() {
  const id = useId();

  return (
    <SynthBody width={87} depth={27} stand={30}>
      <Shade id={`${id}case`} down colors={["#a5141d", "#c81e27", "#b3161f"]} />
      <Shade id={`${id}grey`} down colors={["#7d7f80", "#929494"]} />
      <rect x={-43.5} y={-13.5} width={87} height={27} rx={1} fill={`url(#${id}case)`} />
      <path d="M-42.8-13H42.8" stroke="#ea5a60" strokeWidth={0.3} />
      <path d="M-42.6-12.9H4.6V-1.4H-31.6V11L-42.6 5.6Z" fill="#231b3a" />
      {sections.map(([x, y, width, height]) => (
        <rect key={`${x},${y}`} x={x} y={y} width={width} height={height} rx={1} fill={`url(#${id}grey)`} stroke="#d3a645" strokeWidth={0.2} />
      ))}

      <Knobs at={[[-41, -11], [-37, -10.4], [-29.2, -10.4], [-37, -7.6], [-29.2, -7.4], [-37, -4.7], [-33.2, -4.7], [-21.4, -10], [-24.8, -7], [-20.6, -7], [-24.8, -3.8], ...grid(spread(-13.6, -2, 5), [-10.1]), ...grid(spread(-13.6, -4.9, 4), [-6.2]), ...grid([-13.6, -10.7, -7.8], [-3.7])]} r={0.95} marks="#b3202a" />
      <Buttons at={[[-33.6, -10], [-32, -7.6], [-29.4, -4.6], [-24.8, -10.2], [-18, -9.6], [-17.8, -6.6], [-20.6, -3.8], [-2, -6], [-5.4, -3.5], [-3.5, -3.5], [-1.6, -3.5]]} width={1.5} height={0.8} color="#17181b" />
      <g fill="#6dff3a">
        {[[-33.6, -11.2], [-31, -8.8], [-23.6, -11.4], [-19.2, -11], [-18, -7.8], [-20.6, -5], [-2, -7.1], [-1.6, -4.5], [-35.5, 1.6], [-34, 3]].map(([x, y]) => (
          <circle key={`${x},${y}`} cx={x} cy={y} r={0.26} />
        ))}
      </g>
      <path d={spread(-11.4, -3, 10).map((y) => `M0.8 ${y.toFixed(2)}h3`).join("")} stroke="#b9b4cc" strokeWidth={0.22} />

      <rect x={-41.6} y={-3} width={3.4} height={1.7} fill="#3b0712" />
      <path d="M-41-2.6v0.9M-40.2-2.6h0.8v0.9h-0.8" fill="none" stroke="#ff4470" strokeWidth={0.3} />
      <Buttons at={grid([-41.4, -39.6, -37.8, -36], [0.2])} width={1.4} height={0.7} color="#17181b" />
      <Buttons at={[...grid([-41.4], [-8.6, -7, -5.4]), [-39.6, 2]]} width={1.6} height={0.7} color="#17181b" />
      <Knobs at={[[-33.4, 0]]} r={0.95} marks="#b3202a" />
      <rect x={-38} y={2.4} width={3} height={1.9} rx={0.8} fill="#b0702f" stroke="#5e3710" strokeWidth={0.2} />
      <ellipse cx={-34.4} cy={6.6} rx={0.9} ry={2.6} fill="#a7a49b" stroke="#0d0a18" strokeWidth={0.4} />

      <rect x={-30.8} y={11.2} width={71.6} height={2} fill="#101114" />
      <SynthKeys left={-30.6} right={40.6} top={-0.7} bottom={11.4} count={29} />
    </SynthBody>
  );
}
