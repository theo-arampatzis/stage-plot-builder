import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, SynthBody, SynthKeys, Wheels } from "./SynthParts";
import { grid, spread } from "./synthPaths";

const teal = "#35b8c0";

/** 61-key digital synthesizer with rows of flat teal buttons, about 102 cm wide. */
export default function DigitalSynthArt() {
  const id = useId();

  return (
    <SynthBody width={102} depth={33} stand={35}>
      <Shade id={`${id}case`} down colors={["#1d1716", "#2a2221", "#1f1918"]} />
      <Shade id={`${id}band`} down colors={["#403b39", "#4a4543"]} />
      <rect x={-51} y={-16.5} width={102} height={33} rx={0.7} fill={`url(#${id}case)`} />
      <path d="M-49.6-16V16M49.6-16V16" stroke="#46393a" strokeWidth={0.4} />
      <rect x={-49} y={-7.8} width={98} height={7.2} fill={`url(#${id}band)`} />
      <path d="M-49-7.8H49M-49 0.8H49" stroke="#5e5552" strokeWidth={0.3} />

      <g fill="none" stroke="#b8b2ae" strokeWidth={0.2}>
        <path d="M-2-14H31.4V-9.2H-2ZM-2-11.6H31.4" />
        <path d={spread(0, 29.4, 11).map((x, i) => `M${(x - 0.6).toFixed(1)}-12.2v-1.1h1.2v1.1M${(x - 0.6).toFixed(1)}-9.8v${i % 2 ? -1.1 : -0.7}h1.2`).join("")} />
        <path d="M32.6-14h6.6v4.8h-6.6ZM33-9.6l1.6-3.6 1.6 2 1.6 0.4 1 1.2M41-14h6v4.8h-6ZM41-14l6 4.8M47-14l-6 4.8" />
      </g>

      {[-41.4, -36].map((x, i) => (
        <g key={x}>
          <rect x={x - 1} y={-6.6} width={2} height={4.8} fill="#07080a" />
          <rect x={x - 0.8} y={i ? -6 : -4.4} width={1.6} height={1.3} fill="#4b4645" />
          <path d={`M${x - 0.8} ${i ? -5.35 : -3.75}h1.6`} stroke="#e8eaed" strokeWidth={0.2} />
        </g>
      ))}
      <Buttons at={[...grid(spread(-0.8, 30.6, 16), [-5.8, -2.3]), ...grid([-23.1, -21], [-5.8, -2.3]), [-33, -2.4], [-31, -2.4]]} width={1.9} height={1} color={teal} />
      <Buttons at={[[-25.2, -5.8], [-18.9, -2.3]]} width={1.9} height={1} color="#e59a8c" />
      <Buttons at={[[-18.9, -5.8], [-25.2, -2.3]]} width={1.9} height={1} color="#8077b8" />
      <rect x={-15.4} y={-5.6} width={11} height={3.2} fill="#0a0707" />
      <rect x={-11.2} y={-4.8} width={6} height={1.6} fill="#a5aba0" />
      <path d="M-10.7-4.3h3.6M-10.7-3.7h4.6" stroke="#3b4038" strokeWidth={0.24} />
      <path d="M-14.6-4.6v1.2M-13.4-4.6v1.2" stroke="#ff3f3f" strokeWidth={0.3} />
      <rect x={37.4} y={-6} width={5.8} height={1.5} rx={0.2} fill="#1a1514" stroke="#0a0707" strokeWidth={0.2} />

      <rect x={-49} y={1.8} width={11.4} height={14.2} fill="#191413" />
      <Wheels xs={[-45, -41]} top={6} bottom={12.4} color="#2c2625" ridges="#6e6462" />
      <SynthKeys left={-37.2} right={45.4} top={2.4} bottom={16} count={36} />
    </SynthBody>
  );
}
