import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, Knobs, SynthBody, SynthKeys, Wheels, Wood } from "./SynthParts";
import { grid } from "./synthPaths";

/** 44-key analog synthesizer in a wooden case with a raised panel, about 73 cm wide. */
export default function VintageSynthArt() {
  const id = useId();

  return (
    <SynthBody width={73} depth={44} stand={25}>
      <Shade id={`${id}wood`} down colors={["#43220f", "#6b3a1d", "#4b2712"]} />
      <Shade id={`${id}side`} colors={["#54301a", "#3b1e0e"]} />
      <Shade id={`${id}metal`} down colors={["#a7adb5", "#e3e6ea", "#b4bac2"]} />
      <Shade id={`${id}panel`} down colors={["#101113", "#1f2023"]} />
      <rect x={-36.5} y={-22} width={73} height={44} rx={0.8} fill="#2a1408" />
      <Wood x={-36.5} y={-17} width={2} height={39} id={`${id}side`} />
      <Wood x={34.5} y={-17} width={2} height={39} id={`${id}side`} />
      <Wood x={-34.5} y={0.4} width={69} height={6} id={`${id}wood`} />
      <Wood x={-34.5} y={19} width={69} height={3} id={`${id}wood`} />

      <rect x={-34.6} y={-19} width={69.2} height={19.6} fill={`url(#${id}metal)`} />
      <rect x={-33.6} y={-19} width={67.2} height={18.8} fill={`url(#${id}panel)`} />
      <path d="M-33.6 0.2H33.6" stroke="#6d737c" strokeWidth={0.5} strokeDasharray="1.2 0.25" />
      <Wood x={-35.4} y={-22} width={70.8} height={3.4} id={`${id}wood`} />
      <path d="M-22.4-18.4V-0.6M-5-18.4V-0.6M12-18.4V-0.6M27.4-18.4V-0.6M12-7.6H27.4" stroke="#d9dce1" strokeWidth={0.22} />

      <Knobs at={[[-28, -14.6], [-30.8, -8.6], [-25.4, -8.6], ...grid([-19, -8.4], [-15.4, -10, -4.8]), [-2.4, -15.8], [-2.4, -10.4], [-2.4, -5], [7, -13.2], [7, -7.6], ...grid([15.6, 19.8, 24], [-15.8, -11, -4.6]), [30, -15.4], [30, -6.6]]} r={1.35} cap="#cfd3d9" marks="#c3c8d0" />
      <Knobs at={[[-13.7, -10], [-13.7, -4.8]]} r={1.6} cap="#cfd3d9" marks="#c3c8d0" />
      <Buttons at={grid([2.3], [-15.8, -13.1, -10.4, -7.7, -5])} width={2} height={1.1} color="#79b4bd" />
      <Buttons at={[[10.4, -7.6], [29.9, -11]]} width={1.1} height={2} color="#79b4bd" />
      <Buttons at={[...grid([13.2], [-15.8, -13.4, -11]), [-24.6, -14.6]]} width={1.7} height={1.1} color="#f2722b" />
      <Buttons at={[[-20.9, -3.6]]} width={1.1} height={2} color="#f2722b" />
      <Buttons at={[[-31, -4], [-26, -4]]} width={2} height={0.9} color="#3a3f48" />
      <circle cx={32.2} cy={-10.8} r={0.6} fill="#ff2f3a" />
      <circle cx={32.2} cy={-6.6} r={0.55} fill="#d8d3c4" />

      <rect x={-34.3} y={7} width={6.8} height={11.8} fill="#17181b" />
      <Knobs at={[[-32.2, 8.9]]} r={1} />
      <Wheels xs={[-32.4, -29.4]} top={11.4} bottom={17.4} color="#eef0f2" ridges="#a5abb4" />
      <SynthKeys left={-26.9} right={34.1} top={7} bottom={18.6} count={26} firstNote={3} />
    </SynthBody>
  );
}
