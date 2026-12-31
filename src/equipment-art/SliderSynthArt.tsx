import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, Sliders, SynthBody, SynthKeys } from "./SynthParts";
import { grid } from "./synthPaths";

const orange = "#f0501e";
const blocks = [[-19.2, 3.6], [-11.5, 3.6], [-3.7, 2.9], [0.3, 2.9], [4.2, 4.6], [9.6, 3.8], [14.4, 4.1]];

/** 37-key analog synthesizer with sliders, black and orange, about 58 cm wide. */
export default function SliderSynthArt() {
  const id = useId();

  return (
    <SynthBody width={58} depth={43} stand={20}>
      <Shade id={`${id}case`} down colors={["#17191d", "#22252b", "#1a1c21"]} />
      <rect x={-29} y={-21.5} width={58} height={43} rx={0.8} fill={`url(#${id}case)`} />
      <path d="M-28.4-21V21M28.4-21V21" stroke="#4d5a66" strokeWidth={0.9} />
      <path d="M-27.4-19.8H27.4V6H-27.4ZM-19.6-19.8V6M-12-19.8V6M-4.4-19.8V6M3.6-19.8V6M19.2-19.8V6" fill="none" stroke={orange} strokeWidth={0.3} />

      <path d="M-15.6-8.9h2.4M-7.9-8.9h2.4M-0.8-8.9h1.1M8.8-8.9h0.8M13.4-8.9h1M-17.4-7.4v1.4M-9.7-7.4v1.4M-2.2-7.4v1.4M6.5-7.4v1.4M11.5-7.4v1.4M16.4-7.4v1.4" stroke={orange} strokeWidth={0.25} />
      {blocks.map(([x, width]) => (
        <rect key={x} x={x} y={-10.3} width={width} height={2.8} fill={orange} />
      ))}
      <rect x={-3.8} y={-15.2} width={3.4} height={2.7} fill={orange} />
      <path
        d="M-18.6-9.4h2.4M-18.6-8.4h2.4M-10.9-9.4h2.4M-10.9-8.4h2.4M-3.2-8.9h1.9M0.8-8.9h1.9M5-8.9h3M10.2-9.4h2.6M10.2-8.4h2.6M15-9.4h2.9M15-8.4h2.9M-3.2-14.3h2.2M-3.2-13.4h2.2"
        stroke="#fff"
        strokeWidth={0.3}
        opacity={0.8}
      />

      <Sliders xs={[-18.4, -16.4]} top={-16.4} bottom={-11.6} caps={["#3b76e0"]} />
      <Sliders xs={[-10.8, -8.8]} top={-16.4} bottom={-11.6} caps={["#2fc1a5"]} />
      <Sliders xs={[2, 4.9, 7]} top={-16.4} bottom={-11.6} caps={["#f3b08c", "#4a4f59", "#4a4f59"]} />
      <Sliders xs={[14, 17.6]} top={-16.4} bottom={-11.6} caps={["#4a4f59"]} />
      <Sliders xs={[20.8, 23]} top={-16.4} bottom={-11.6} caps={["#e23b3b"]} />
      <Sliders xs={[-25.4]} top={-5.4} bottom={-0.4} caps={["#4a4f59"]} />
      <Sliders xs={[-18.6, -16.8, -15, -13.2]} top={-5.4} bottom={-0.4} caps={["#e23b3b", "#f3cf3c", "#3b76e0", "#f28b4b"]} />
      <Sliders xs={[-11, -9.2, -7.4, -5.6]} top={-5.4} bottom={-0.4} caps={["#f28b4b", "#f3cf3c", "#2fc1a5", "#f28b4b"]} />
      <Sliders xs={[-3.2, -1.2, 2.4]} top={-5.4} bottom={-0.4} caps={["#3b76e0", "#f4f5f7", "#f3cf3c"]} />
      <Sliders xs={[4.8, 6.7, 8.6, 10.5, 12.4, 14.3, 17.4]} top={-5.4} bottom={-0.4} caps={["#f4f5f7", "#3b76e0", "#2fc1a5", "#4a4f59", "#f3cf3c", "#e23b3b", "#e23b3b"]} />
      <Sliders xs={[20.4, 22.2, 24, 25.8]} top={-5.4} bottom={-0.4} caps={["#e23b3b"]} />

      <Buttons at={grid([-18.6, -16.8, -13.2, -11, -9.2, -5.6, -3.2, -1.2, 0.7, 4.8, 6.7, 8.6, 10.5, 12.4, 14.3, 17.4, 20.4, 22.2, 25.8], [3])} width={0.8} height={1.6} color="#3a3f48" />
      <Buttons at={[[-22.2, -15.4], [-14.4, -15.4], [-6.8, -15.4], [9.2, -15.4], [15.8, -15.4]]} width={0.8} height={1.8} color="#3a3f48" />
      <Buttons at={grid([-25.4, -23.4, -21.4], [2.9])} width={1.8} height={2.2} color="#f4f5f7" />
      <Buttons at={[[-21.8, -3]]} width={0.8} height={2.4} color="#f4f5f7" />
      <Buttons at={[[25.6, -13.6]]} width={0.8} height={1.6} color="#ff2f45" />

      <SynthKeys left={-24.7} right={24.7} top={9} bottom={20.8} count={22} />
    </SynthBody>
  );
}
