import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, Knobs, Sliders, SynthBody, Wood } from "./SynthParts";
import { grid } from "./synthPaths";

/** Desktop synthesizer without keys, with wooden ends, about 46 cm wide. */
export default function DesktopSynthArt() {
  const id = useId();

  return (
    <SynthBody width={46} depth={23}>
      <Shade id={`${id}wood`} colors={["#8a5636", "#6b3f25"]} />
      <Shade id={`${id}case`} down colors={["#17191c", "#23262a"]} />
      <rect x={-22.4} y={-11.6} width={44.8} height={23.2} rx={0.5} fill={`url(#${id}case)`} />
      <Wood x={-23.2} y={-11.6} width={1.3} height={23.2} id={`${id}wood`} />
      <Wood x={21.9} y={-11.6} width={1.3} height={23.2} id={`${id}wood`} />
      <path d="M-19-10V-1.6M-15.4-10V-1.6M-2-10V10.2M0.4-10V-1.6M3.4-10V10.2M11.3-10V10.2M13.8 6.4V10.2" stroke="#3f444c" strokeWidth={0.25} />
      <path d="M-21.7-10.2H21.7M-21.7-6.2H-19.2M0.6-6.2H21.7M-21.7-1.3H21.7M-21.7 2.6H-2.2M11.5 2.6H21.7M-21.7 6.4H-2.2M11.5 6.4H21.7" stroke="#6cc3e6" strokeWidth={0.32} />

      <Knobs at={[[-20.5, -8.3], [-17.2, -4.9], [-3.9, -4.9], [-0.8, -8.3], [1.9, -4.4], [5.6, -8.3], [9.9, -8.3], [15.4, -8.3], [20.2, -8.3], ...grid([-18.2, -15.6, -11.2, -8.4, -5.6], [0.6, 4.5, 8.3]), ...grid([-0.8, 1.9], [0.6, 4.5, 8.3]), ...grid([4.8, 7.4, 10], [0.6, 4.5]), ...grid([12.7, 15.4, 20.2], [0.6]), ...grid([12.7, 15.8, 20.2], [4.5]), [15.4, 8.3], [20.2, 8.3]]} r={0.9} cap="#d5d8dd" marks="#aab0b9" />
      <Knobs at={[[7.4, 8]]} r={1.25} cap="#d5d8dd" marks="#aab0b9" />
      <Sliders xs={[4.7, 6.5, 8.3, 10.1]} top={-5.2} bottom={-2.1} caps={["#c3c8d0"]} capWidth={1.1} />
      <Sliders xs={[14.8, 16.6, 18.4, 20.2]} top={-5.2} bottom={-2.1} caps={["#c3c8d0"]} capWidth={1.1} />

      <Buttons at={[[-14.2, -8.4]]} width={1.3} height={0.7} color="#ff8a1f" />
      <Buttons at={[...grid([-12, -10.2, -8.4, -6.6], [-9, -7.7]), [-10.2, -2.4], [-8.4, -2.4], [-0.8, -4.8], [-0.8, -2.6], [1.9, -2.3], [18, 4.5], [12.6, 8]]} width={1.3} height={0.65} color="#f4f5f7" />
      <Buttons at={grid([-20.5], [-4.8, -3.1])} width={1.2} height={1.2} color="#b9d4ea" />
      <Buttons at={[...grid([-18.1, -16.3], [-9, -7.7, -2.4]), ...grid([-14.3], [-5.7, -4.6, -3.5]), ...grid([-20.5, -13.4, -3.2], [1.3, 5.2, 9]), [18, 1.3], [18, 9], [4.8, 7.5], [4.8, 9.5], [10, 9.5]]} width={1.2} height={0.6} color="#30343b" />
      <g fill="#ff9a2b">
        {[[-20.5, 0], [-20, 3.9], [-20.9, 7.7], [-13.4, 0], [-13, 3.9], [-13.8, 7.7], [-3.2, 0], [-3.2, 3.9], [-3.2, 7.7], [2.6, -9], [7.8, -8.8], [12.6, -9], [17.8, -8.2], [12.8, -5], [18, -0.2], [18, 7.6], [10, 7.6]].map(([x, y]) => (
          <rect key={`${x},${y}`} x={x - 0.3} y={y - 0.15} width={0.6} height={0.3} />
        ))}
      </g>
      <rect x={-13} y={-6.1} width={7.6} height={2.8} fill="#05070a" stroke="#4a4f58" strokeWidth={0.2} />
      <path d="M-12.4-5.4h4.6M-12.4-4.7h2.8M-8.6-4.7h1.6M-12.4-4h3.6" stroke="#cfe6f7" strokeWidth={0.32} />
    </SynthBody>
  );
}
