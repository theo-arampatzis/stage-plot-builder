import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, Knobs, Sliders, SynthBody, SynthKeys } from "./SynthParts";
import { grid, spread } from "./synthPaths";

const red = "#c8283a";
const blue = "#2f74c4";
const cream = "#eceae2";
const orange = "#f0a83c";
const violet = "#8b9ddf";

/** 61-key eighties synthesizer with red and blue stripes, about 99 cm wide. */
export default function EightiesSynthArt() {
  const id = useId();

  return (
    <SynthBody width={99} depth={32} stand={34}>
      <Shade id={`${id}case`} down colors={["#3b3e44", "#494d54", "#3d4046"]} />
      <rect x={-49.5} y={-16} width={99} height={32} rx={0.8} fill="#17191c" />
      <rect x={-46} y={-16} width={92} height={17.2} fill={`url(#${id}case)`} />
      <path d="M-46-14.6H46" stroke="#1d1f23" strokeWidth={0.4} />
      <path d="M-49-15.4V15.4M49-15.4V15.4" stroke="#383c43" strokeWidth={0.5} />
      <path d="M-46-13.4H-25" stroke={cream} strokeWidth={1.1} />
      <path d="M-25-13.4H25.2" stroke={red} strokeWidth={1.3} />
      <path d="M25.2-13.4H46" stroke={blue} strokeWidth={1.1} />
      <path d="M-46-6.8H-25" stroke={cream} strokeWidth={0.35} />
      <path d="M-25-6.8H25.2" stroke={red} strokeWidth={0.45} />
      <path d="M25.2-6.8H46" stroke={blue} strokeWidth={0.35} />
      <path d="M-25-12.8V0.4M25.2-12.8V0.4M-20.8-12.8V-7M-3-12.8V-7M-0.6-12.8V-7M9.4-12.8V-7M12.8-12.8V-7M19.6-12.8V-7" stroke={cream} strokeWidth={0.2} />

      <Sliders xs={[-23.6, -22]} top={-11.6} bottom={-8} />
      <Sliders xs={[-14, -12.4, -5.6, -4.1]} top={-11.6} bottom={-8} />
      <Sliders xs={[-1.8, 0.7, 2.2, 5.2, 6.7, 8.2, 11.4]} top={-11.6} bottom={-8} />
      <Sliders xs={[14, 15.4, 16.8, 18.2]} top={-11.6} bottom={-8} />
      <Buttons at={[...grid([-19.6, -18, -16.4, -9.4, -7.8, 20.9], [-9.7]), ...grid([-22, -20.4, -16.2, 16.4], [-2.9])]} width={1.4} height={1.1} color={cream} />
      <Buttons at={[...grid([22.4, 23.9], [-9.7]), ...grid([-23.6, 18.6, 20.9, 22.4, 23.9], [-2.9])]} width={1.4} height={1.1} color={orange} />
      <Buttons at={[[-18.3, -2.9]]} width={1.4} height={1.1} color="#5b8fe0" />
      <Buttons at={[...grid(spread(-14, -3.2, 8), [-2.9]), ...grid(spread(3.6, 14.4, 8), [-2.9])]} width={1.4} height={1.1} color={violet} />
      <path d="M-14.6-5.6H-2.5M3-5.6H15" stroke={blue} strokeWidth={0.6} />
      <rect x={-1.7} y={-4.2} width={3.6} height={2.4} fill="#25060a" stroke="#0b0c0e" strokeWidth={0.3} />
      <path d="M-1-3.6h0.9v1.2h-0.9ZM-1-3h0.9M0.4-3.6h0.9v1.2h-0.9ZM0.4-3h0.9" fill="none" stroke="#ff3f3f" strokeWidth={0.24} />
      <path d="M-15.4-10.6v2M-6.8-10.6v2" stroke="#07080a" strokeWidth={0.8} />

      <rect x={-46} y={1.6} width={8} height={14} fill="#303339" />
      <Knobs at={[[-43.6, 4], [-40.4, 4]]} r={1} marks={cream} />
      <Sliders xs={[-44, -42.2, -40.4]} top={7} bottom={10} />
      <rect x={-44} y={12.4} width={4.2} height={1.9} rx={0.9} fill="#07080a" />
      <rect x={-42.5} y={12.7} width={1.2} height={1.3} rx={0.3} fill="#4a4f59" />
      <SynthKeys left={-37.6} right={45.8} top={1.9} bottom={15.4} count={36} />
    </SynthBody>
  );
}
