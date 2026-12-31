import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, Knobs, Sliders, SynthBody, SynthKeys, Wheels } from "./SynthParts";
import { grid, spread } from "./synthPaths";

/** 88-key silver workstation keyboard, about 136 cm wide. */
export default function WorkstationArt() {
  const id = useId();

  return (
    <SynthBody width={136} depth={43} stand={46}>
      <Shade id={`${id}case`} down colors={["#9b9fa2", "#b4b8ba", "#a6aaad"]} />
      <Shade id={`${id}back`} down colors={["#777b78", "#8d918d"]} />
      <Shade id={`${id}end`} colors={["#47555c", "#313c42"]} />
      <rect x={-68} y={-21.5} width={136} height={43} rx={1} fill={`url(#${id}end)`} />
      <rect x={-64} y={-21.3} width={128} height={42.4} fill={`url(#${id}case)`} />
      <rect x={-64} y={-21.3} width={128} height={4.8} fill={`url(#${id}back)`} />
      <path d="M-64-16.4H64" stroke="#d6dadb" strokeWidth={0.3} />
      <rect x={-28} y={-21.3} width={11.6} height={26.4} fill="#55595c" />
      <path d="M-25-16V5M-22.2-16V5M-19.4-16V5" stroke="#787d80" strokeWidth={0.3} />
      <path d={spread(29, 42, 18).map((x) => `M${x.toFixed(1)}-20v2`).join("")} stroke="#4c504d" strokeWidth={0.35} />
      <rect x={-45} y={-20.2} width={5.6} height={2} fill="#17191c" />
      <rect x={-36} y={-20} width={4} height={1.4} fill="#4c504d" />

      <Knobs at={grid([-25.6, -23.4, -21.2, -19], [-10.4])} r={1} body="#26282c" cap="#4b4f56" />
      <Buttons at={[[-29.8, -10.4], [-14.4, -10.4]]} width={1.4} height={1.3} color="#3a3d42" />
      <rect x={-31} y={-7.2} width={11.2} height={7.2} fill="#17181b" />
      <Sliders xs={[-28, -25.6, -23.2, -20.8]} top={-6.2} bottom={-1} marks="#5b6068" />
      <Buttons at={grid([-17.6, -15.4, -13.2], [-7.2, -1.2])} width={1.6} height={1.2} color="#3a3d42" />
      <Buttons at={grid([-17.6, -15.4, -13.2], [-4.8, -3])} width={1.6} height={1.2} color="#eef0f2" />
      <Buttons at={grid([-9.4, -7.4, -5.4], [-7.8, -5.6, -3.4, -1.2])} width={1.5} height={1.2} color="#3a3d42" />

      <rect x={-3} y={-10} width={16} height={9.4} fill="#8d9193" />
      <rect x={-1.6} y={-9} width={12.6} height={4} fill="#1d2a1a" />
      <rect x={-1.1} y={-8.6} width={11.6} height={3.2} fill="#58c65a" />
      <path d="M-0.6-7.8h5M-0.6-7h8M-0.6-6.2h3.4M6-6.2h3" stroke="#1c4a20" strokeWidth={0.32} />
      <Buttons at={[...grid(spread(-2, 11.6, 7), [-3.2]), ...grid(spread(-1, 10.6, 6), [-1.4])]} width={1.4} height={1} color="#3a3d42" />
      <circle cx={16.6} cy={-7.6} r={2} fill="#17181b" stroke="#6d7276" strokeWidth={0.3} />
      <circle cx={17.3} cy={-8.2} r={0.5} fill="#3a3d42" />
      <Buttons at={[...grid([14.6, 18.8], [-4, -2, -0.4]), [16.7, -3], [16.7, -1.2]]} width={1.4} height={1} color="#3a3d42" />
      <Buttons at={grid(spread(24.6, 36.4, 8), [-8, -5.6, -3.2, -0.9])} width={1.4} height={1} color="#3a3d42" />
      <Buttons at={grid([39.4], [-8, -5.6, -3.2, -0.9])} width={1.7} height={1.4} color="#5b6064" />

      <path d="M-64 5.2H64" stroke="#7c8184" strokeWidth={0.4} />
      <Wheels xs={[-60.6, -57]} top={9.6} bottom={15.4} />
      <SynthKeys left={-53.2} right={62} top={5.8} bottom={19.8} count={52} firstNote={5} />
    </SynthBody>
  );
}
