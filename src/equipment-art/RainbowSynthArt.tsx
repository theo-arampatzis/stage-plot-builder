import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, Knobs, Sliders, SynthBody, SynthKeys, Wood } from "./SynthParts";
import { grid, spread } from "./synthPaths";

const orange = "#f07a24";
const cream = "#ece8d6";
const strips = [[-38.4, 6.6], [-31.4, 11], [-20, 9.2], [-10.4, 14.4], [6, 3], [9.4, 3.2], [13, 13], [26.4, 3.6], [31.8, 9.8], [42, 9]];
const buttons = [
  { color: "#ee5a2a", xs: [-44.4, 42.2] },
  { color: "#f0a03a", xs: [-42, -40.3, -38.6, -36.9, 33.6, 35.3, 37, 38.7] },
  { color: "#efd640", xs: [-34.4, -32.7, -31, -29.3, 26.8, 28.5, 30.2, 31.9] },
  { color: cream, xs: [-26.8, -25.1, -23.4, -21.7, ...spread(10, 21.9, 8)] },
  { color: "#5cc23c", xs: [-19.3, -17.6, 24.4] },
  { color: "#48b3e0", xs: [-15.2, -13.5, -11.8, 44.8, 46.5, 48.2] },
  { color: "#2f62cf", xs: [-9.4, -7.7] },
];

/** 61-key analog synthesizer with a row of colored buttons, about 106 cm wide. */
export default function RainbowSynthArt() {
  const id = useId();

  return (
    <SynthBody width={106} depth={48} stand={37}>
      <Shade id={`${id}case`} down colors={["#3a3d43", "#4a4e55", "#3b3e44"]} />
      <Shade id={`${id}side`} colors={["#8f8574", "#6b6252"]} />
      <rect x={-52.4} y={-24} width={104.8} height={48} rx={0.8} fill={`url(#${id}case)`} />
      <rect x={-52} y={-24} width={104} height={1.8} fill="#1f2b45" />
      <Wood x={-53} y={-24} width={1.1} height={48} id={`${id}side`} line="#3d372c" />
      <Wood x={51.9} y={-24} width={1.1} height={48} id={`${id}side`} line="#3d372c" />
      <path d={spread(-45, 44, 75).map((x) => `M${x.toFixed(1)}-21.2v2.2`).join("")} stroke="#1a1c20" strokeWidth={0.55} />
      <path d="M-52-16H52M-52-3.8H52M-52 3H52M-38.8-16V-3.8M5.2-16V-3.8M31-16V-3.8M-43.2-3.8V3M-16.4-3.8V3M-6.4-3.8V3M8.6-3.8V3M25.6-3.8V3M43.6-3.8V3" stroke="#c9cdd4" strokeWidth={0.22} />
      {strips.map(([x, width]) => (
        <rect key={x} x={x} y={-15.3} width={width} height={2.1} fill={orange} />
      ))}
      <path d={strips.map(([x, width]) => `M${(x + width * 0.3).toFixed(1)}-14.25h${(width * 0.4).toFixed(1)}`).join("")} stroke="#3a1c06" strokeWidth={0.7} />
      <path d="M-27.6-5.2h3M-20-5.2h2M-9.6-5.2h2M6-5.2h3M22.6-5.2h4M27.6-5.2h3M39-5.2h2M49.4-5.2h2" stroke={orange} strokeWidth={0.8} />

      <Knobs at={[[-49, -8.4], [-45.6, -8.4], [-33, -8.4], [-16.4, -8.4], [-12.8, -8.4], [-4, -8.4], [-0.6, -8.4], [3, -8.4], [7.4, -8.4], [-49, -0.5]]} r={1.15} marks={cream} />
      <Sliders xs={[-42, -37.4, -35.8, -29.4, -27.8, -23.4, -19]} top={-11} bottom={-6.6} />
      <Sliders xs={[11, 14.4, 16, 19.6, 23.4, 25, 27.6, 29.2]} top={-11} bottom={-6.6} />
      <Sliders xs={[33, 34.7, 36.4, 38.1, 43.2, 44.9, 46.6, 48.3]} top={-11} bottom={-6.6} />
      <Buttons at={grid([-40.4, -25.6, -21.4, -8.2, -6.4, 17.8, 21.6, 40, 50], [-8.6])} width={0.7} height={1.6} color={cream} />
      {buttons.map(({ color, xs }) => (
        <Buttons key={color} at={grid(xs, [-0.4])} width={1.4} height={2.4} color={color} />
      ))}
      <path d={[...buttons.flatMap(({ xs }) => xs)].map((x) => `M${(x - 0.35).toFixed(2)}-1h0.7`).join("")} stroke="#0b0c0e" strokeWidth={0.3} opacity={0.6} />
      <rect x={-4.6} y={-3} width={11.6} height={5.2} fill="#7d828b" />
      <rect x={-2.6} y={-1.9} width={7.6} height={3} fill="#22070a" stroke="#dfe3e8" strokeWidth={0.25} />
      <path d="M-1.6-1.1h1v1.4h-1ZM-0.1-1.1h1v1.4h-1ZM2-1.1h1v1.4h-1ZM3.4-1.1h1v1.4h-1Z" fill="none" stroke="#ff3a34" strokeWidth={0.25} />

      <path d="M-52 5.8H52" stroke="#24262b" strokeWidth={0.5} />
      <rect x={-51.6} y={6.4} width={17} height={14.6} fill="#2e3137" />
      <Sliders xs={[-50, -48.2, -46.4, -44.6]} top={12} bottom={17} />
      <Buttons at={grid([-50, -48.2, -46.4, -44.6], [9.4])} width={0.7} height={1.4} color={cream} />
      <Knobs at={[[-40.8, 9.2], [-37, 9.2]]} r={1.1} marks={cream} />
      <Buttons at={[[-40.8, 12.8]]} width={3.4} height={1.6} color="#e9e3bd" />
      <Buttons at={[[-37, 12.8]]} width={0.7} height={1.8} color={cream} />
      <rect x={-41.4} y={16.6} width={5} height={1.7} rx={0.8} fill="#07080a" />
      <SynthKeys left={-34.2} right={49} top={6.8} bottom={20.6} count={36} />
      <path d="M-51.6 22H51.6" stroke="#5b6069" strokeWidth={0.3} />
    </SynthBody>
  );
}
