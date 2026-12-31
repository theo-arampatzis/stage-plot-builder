import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, Knobs, SynthBody, SynthKeys } from "./SynthParts";
import { grid, spread } from "./synthPaths";

const outline = "M-42-7L-41-3.6L-22-1.4L-24.6 9.6Q-25 11.6-23 11.8L38 13.6Q41 13.6 41.2 11L42-7.6Q42-9.8 40-10L27-10.4Q24-10.8 22-13.4Q21.4-14 20.4-13.8L-14-9.6Q-17-9.2-19-7.6Z";

/** 37-key keytar on a stand, about 84 cm wide. Its neck is at the player's left. */
export default function KeytarArt() {
  const id = useId();

  return (
    <SynthBody width={84} depth={27} stand={[-28, 12]} outline={outline}>
      <Shade id={`${id}red`} down colors={["#b3303c", "#8c1c28", "#6f141e"]} />
      <Shade id={`${id}panel`} down colors={["#24262b", "#121317"]} />
      <path d={outline} fill={`url(#${id}red)`} stroke="#4a0c14" strokeWidth={0.4} />
      <path d="M-13-8.8L20.4-12.9M27-9.6L40-9.2" fill="none" stroke="#e0717a" strokeWidth={0.5} opacity={0.7} strokeLinecap="round" />

      <path d="M-34.6-6.4L-19.4-6.8L-21.4-2.2L-34-3.6Z" fill={`url(#${id}panel)`} stroke="#000" strokeWidth={0.2} />
      <path d="M-29.6-5.7L-20.6-5.9" stroke="#000" strokeWidth={1.3} />
      <path d="M-29.6-6.1L-20.6-6.3" stroke="#535963" strokeWidth={0.2} />
      <Buttons at={[[-33, -5.4], [-31.4, -5.4], [-26.2, -3.9], [-24, -3.6]]} width={1.2} height={0.7} color="#a9afb8" />

      <path d="M-17-7.4H41.9L41.2 11Q41 13.6 38 13.6L-21.6 11.8Z" fill={`url(#${id}panel)`} />
      <path d="M-16.8-7H41.6" stroke="#4d525b" strokeWidth={0.7} />
      <path d="M-14.6 9.6H34.6V12.6L-14.8 11.4Z" fill="#050608" />
      <path d="M-14 10.3H34" stroke="#454a53" strokeWidth={0.35} />

      <Knobs at={[[-15.6, -4]]} r={1.1} line="#f4f5f7" />
      <rect x={-18.6} y={4.4} width={3.6} height={2.3} fill="#2a0508" />
      <path d="M-18 5v1.2h0.7v-1.2ZM-16.8 5v1.2h0.7v-1.2ZM-15.6 5v1.2" fill="none" stroke="#ff3f3f" strokeWidth={0.25} />
      <circle cx={-17.4} cy={7.8} r={0.25} fill="#6dff3a" />

      <Buttons at={[...grid(spread(-10.6, -3.4, 4), [-6.1]), ...grid(spread(15.6, 33.4, 8), [-6.1])]} width={1.7} height={0.9} color="#6a7079" />
      <Buttons at={[[-8.2, -6.1], [15.6, -6.1]]} width={1.7} height={0.9} color="#ff3a40" />
      <Buttons at={[[-5.8, -6.1]]} width={1.7} height={0.9} color="#5fdc3a" />
      <circle cx={38} cy={-4.6} r={0.9} fill="#d5d8dd" stroke="#5b6069" strokeWidth={0.2} />
      <circle cx={38} cy={-4.6} r={0.45} fill="#07080a" />
      <circle cx={38} cy={0.4} r={2.4} fill="#0b0c0f" stroke="#43474f" strokeWidth={0.3} />
      <path d="M36.4-0.8a2 2 0 0 1 1.6-0.8" fill="none" stroke="#7b828d" strokeWidth={0.3} />
      <g fill="#d5d8dd" stroke="#5b6069" strokeWidth={0.2}>
        <rect x={41.4} y={-2.6} width={1.6} height={1.5} rx={0.4} />
        <rect x={-25.6} y={7} width={1.6} height={1.5} rx={0.4} />
      </g>

      <SynthKeys left={-13.4} right={33.8} top={-4.8} bottom={9} count={22} />
    </SynthBody>
  );
}
