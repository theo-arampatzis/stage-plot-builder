import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, Knobs, SynthBody, SynthKeys, Wood } from "./SynthParts";
import { grid, spread, type Point } from "./synthPaths";

const panels = [[-46, -19, 10.4, 17], [-34.4, -19, 9.6, 17], [-23.6, -19, 15.6, 17], [-6.8, -19, 17.4, 9.8], [11, -19, 17.4, 9.8], [28.8, -19, 17.6, 9.8], [-6.8, -8.6, 10.6, 6.6], [4.2, -8.6, 42.2, 6.6]];
const off: Point[] = [...grid([-43.8, -40.8, -37.8], [-11.6]), ...grid([-32.4, -26.8], [-11.6]), ...grid([-15.8], [-11.6, -4.6]), [-20.8, -8.1], [-10.8, -8.1], [-20.8, -4.6], [-10.8, -4.6], ...grid([-5.4, 0.6, 3.2, 14.6, 23.4], [-11.4]), ...grid([-5.2, -2.8, -0.4, 2, 6, 8.8], [-5.2]), ...grid(spread(21, 37.4, 8), [-5.2]), [41, -5.2], [44.4, -5.2]];
const lit: Point[] = [[-29.6, -11.6], [-20.8, -11.6], [-10.8, -11.6], [-15.8, -8.1], [-2.8, -11.4], [6, -11.4], [8.8, -11.4], [17.6, -11.4], [26.4, -11.4]];

/** 61-key analog synthesizer with grey panels and wooden ends, about 103 cm wide. */
export default function GreyPanelSynthArt() {
  const id = useId();

  return (
    <SynthBody width={103} depth={42} stand={36}>
      <Shade id={`${id}wood`} colors={["#9b6a42", "#744626"]} />
      <Shade id={`${id}case`} down colors={["#191a1d", "#27292d", "#1b1c1f"]} />
      <Shade id={`${id}panel`} down colors={["#a3acbb", "#b7bfcc"]} />
      <rect x={-50.4} y={-21} width={100.8} height={42} rx={0.6} fill={`url(#${id}case)`} />
      <Wood x={-51.5} y={-21} width={1.9} height={42} id={`${id}wood`} />
      <Wood x={49.6} y={-21} width={1.9} height={42} id={`${id}wood`} />
      <path d="M-49.4-0.4H49.4" stroke="#3b3e45" strokeWidth={0.4} />
      <path d="M-49.4 18.4H49.4" stroke="#44484f" strokeWidth={0.4} />
      {panels.map(([x, y, width, height]) => (
        <rect key={`${x},${y}`} x={x} y={y} width={width} height={height} fill={`url(#${id}panel)`} />
      ))}
      <path d="M-18.4-17.6V-3.6M-13.2-17.6V-3.6M-43-3.2h4.4M-31.8-3.2h4.4M-18-2.9h4.4M-0.8-10h5M17.4-10h4.6M34-14.2h7M-3.4-3.2h4M22-3.2h5" stroke="#eef1f6" strokeWidth={0.3} />

      <Knobs at={[[-43.4, -15.8], [-38.2, -15.8], [-40.8, -7], [-32.2, -15.8], [-27, -15.8], [-29.6, -7], ...grid([-20.8, -15.8, -10.8], [-15.8]), ...grid([-4.4, 1.9, 8.2], [-15.6]), ...grid([13.6, 19.7, 25.8], [-15.6]), ...grid([31, 35.4, 39.8, 44.2], [-16.4, -11.8])]} r={1.35} />
      <Buttons at={off} width={1.8} height={1.8} color="#1d1e22" light="#5a2226" />
      <Buttons at={lit} width={1.8} height={1.8} color="#1d1e22" light="#ff4a52" />
      <Knobs at={[[11.4, -5.2], [18.6, -5.2]]} r={0.9} />
      <rect x={12.8} y={-6.5} width={4.4} height={2.6} fill="#05070a" />
      <path d="M13.4-5.7h2.6M13.4-4.8h3.2" stroke="#d6e6f5" strokeWidth={0.3} />

      <rect x={-49.4} y={3} width={13.8} height={15} fill="#141518" />
      <Knobs at={[[-47, 5], [-38, 5]]} r={1.2} />
      <Buttons at={[[-43.8, 4.6], [-41.2, 4.6], [-47.6, 9.4]]} width={1.3} height={1.3} color="#1d1e22" light="#ff4a52" />
      <Buttons at={[...grid([-47.6, -45, -42.4, -39.8, -37.2], [15.4]), [-37.2, 9.4]]} width={1.3} height={1.5} color="#2a2c31" light="#8d3238" />
      <rect x={-45.4} y={7} width={5.8} height={5.8} fill="#4b4f57" />
      <rect x={-44.6} y={7.8} width={4.2} height={4.2} fill="#07080a" />
      <rect x={-44.6} y={8.6} width={4.2} height={1.7} rx={0.4} fill="#30343b" />
      <SynthKeys left={-35} right={49.2} top={3.2} bottom={17.8} count={36} />
    </SynthBody>
  );
}
