import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, Knobs, Sliders, SynthBody, SynthKeys, Wheels } from "./SynthParts";
import { circles, grid, type Point } from "./synthPaths";

const blue = "#93d1ee";
const green = "#97dc74";
const yellow = "#f3e97a";
const outlined = [[-21.8, 8.2], [-4.5, 4.1], [0, 4.1], [13.2, 8.3]];
const sockets: Point[] = [
  ...grid([-24.3], [-15.2]),
  ...grid([-25.4, -23.2], [-13.6]),
  ...grid([-20.8, -14.6], [-15.2]),
  ...grid([-18.6, -16.6], [-13.6]),
  ...grid([-11.2, -6.9], [-15.2]),
  ...grid([-12.2, -10, -8, -5.9], [-13.6]),
  ...grid([-3.5, -1.4, 1, 3.1], [-15.2, -13.6]),
  ...grid([1, 3.1], [-8.4, -2.7]),
  ...grid([5.5, 11.8], [-15.2]),
  ...grid([7.6, 9.8], [-13.6]),
  ...grid([17.4], [-15.2]),
  ...grid([15.3, 19.4], [-13.6]),
  ...grid([24.1], [-15.2]),
  ...grid([22.9, 25.2], [-13.6]),
];

/** 32-key semi-modular synthesizer with a colored panel, about 58 cm wide. */
export default function ColorBlockSynthArt() {
  const id = useId();

  return (
    <SynthBody width={58} depth={36} stand={20}>
      <Shade id={`${id}case`} down colors={["#1b1c1f", "#26282c", "#1b1c1f"]} />
      <path d="M-28.2-17.4Q-28.2-18-27.6-18H27.6Q28.2-18 28.2-17.4V2L29 3.4V17.4Q29 18 28.4 18H-28.4Q-29 18-29 17.4V3.4L-28.2 2Z" fill={`url(#${id}case)`} />
      <path d="M-27.5-17.4V2L-28.2 3.6V17.2M27.5-17.4V2L28.2 3.6V17.2" fill="none" stroke="#4a4e56" strokeWidth={0.5} />
      <g>
        <rect x={-26.4} y={-16.8} width={4.2} height={15.4} fill={yellow} />
        <rect x={-13.1} y={-16.8} width={8.2} height={15.4} fill={blue} />
        <rect x={4.6} y={-16.8} width={8.2} height={15.4} fill={green} />
        <rect x={22} y={-5.6} width={4.3} height={4.2} fill="#e2616b" />
        <rect x={-26.4} y={-0.9} width={52.7} height={2.5} fill={blue} />
      </g>
      <g fill="#141518" stroke="#eceef1" strokeWidth={0.2}>
        {outlined.map(([x, width]) => (
          <rect key={x} x={x} y={-16.7} width={width} height={15.2} />
        ))}
        <rect x={22.1} y={-16.7} width={4.1} height={10.7} />
      </g>
      <path d="M-9-15.6V-2.6M-10.4-7.2h2.6" stroke="#2a4f61" strokeWidth={0.2} />

      <Knobs at={[[-24.4, -11], [-17.7, -11], ...grid([-19.7, -15.6], [-7.2, -3.4]), ...grid([-11.1, -7], [-11, -3.4]), [-7, -7.2], ...grid([-2.5], [-11, -7.2, -3.4]), [2, -11], [2, -5.4], [6.6, -3.4], [10.8, -3.4], ...grid([15.3], [-11, -7.2, -3.4]), [24.2, -11], [24.2, -3.4]]} r={0.95} cap="#d5d8dd" line="#fff" />
      <Knobs at={[[8.7, -11]]} r={1.7} cap="#d5d8dd" line="#fff" marks="#24421a" />
      <Buttons at={[[-11.1, -7.2]]} width={1.9} height={1.8} color="#ef6f73" />
      <Buttons at={[...grid([-24.4], [-7.6, -5.4, -3]), [8.7, -7], [24.2, -7.8]]} width={0.6} height={0.9} color="#f4f5f7" />
      <Sliders xs={[19.3]} top={-10.4} bottom={-3.8} capWidth={2} />
      <path d={circles(sockets, 0.48)} fill="#c9ccd1" stroke="#50545b" strokeWidth={0.12} />
      <path d={circles(sockets, 0.24)} fill="#07080a" />

      <Knobs at={[[-25.7, 4.9]]} r={0.95} cap="#d5d8dd" />
      <Buttons at={[[-23, 5]]} width={1.7} height={1.7} color={green} />
      <Buttons at={[[-21.2, 5]]} width={1.7} height={1.7} color={blue} />
      <Buttons at={[[-19.4, 5]]} width={1.7} height={1.7} color={yellow} />
      <Wheels xs={[-24.6, -21]} top={8.2} bottom={14} color="#eef0f2" ridges="#a5abb4" />
      <SynthKeys left={-17.9} right={27} top={3.1} bottom={17.2} count={19} firstNote={3} />
    </SynthBody>
  );
}
