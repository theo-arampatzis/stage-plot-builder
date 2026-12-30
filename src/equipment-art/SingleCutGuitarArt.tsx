import { useId } from "react";
import { BridgeAndTailpiece, CoveredPickup, ThreeAndThreeHeadstock } from "./ElectricGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { RoundKnobs } from "./HardwareParts";

const body =
  "M-2.4 4.8C-7 4.6-10.6 7.2-10.5 11.4C-10.4 15-8 16.6-8 19.6C-8.2 24.4-15.4 26-15.4 34.4C-15.2 43.8-7 49 1 49C10.4 48.8 17.4 42.8 17.4 34.6C17.4 26.6 10.6 24.4 10.5 19.6C10.6 16.2 13.4 14.2 13.3 11C13.2 9 11.6 8.2 10 9.4C8.6 10.6 8 11.8 6.6 11.7C4.6 11.6 3 9.6 1.4 6V4.8Z";

/** Electric guitar with one cutaway and a flamed sunburst top, on a stand. */
export default function SingleCutGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}body`} cx="50%" cy="66%" r="54%">
          <stop offset="0" stopColor="#f7c653" />
          <stop offset="0.45" stopColor="#ea9a35" />
          <stop offset="0.75" stopColor="#cc4524" />
          <stop offset="1" stopColor="#96201a" />
        </radialGradient>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
      </defs>
      <GuitarStand y={45} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#4a0f0c" strokeWidth={0.6} />
      <g clipPath={`url(#${id}clip)`} fill="none" stroke="#a8561a" strokeWidth={0.5} opacity={0.3}>
        {[20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45].map((y) => (
          <path key={y} d={`M-13 ${y + 1}Q-8 ${y - 1.4}-1 ${y + 0.4}T14 ${y - 0.6}`} />
        ))}
      </g>
      <path d={body} transform="translate(0 1.2) scale(0.955)" fill="none" stroke="#f7e6c0" strokeWidth={0.55} />
      <path d="M-8.4 9.6C-9 12.6-6.4 15.6-6.4 19" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.6} strokeLinecap="round" />
      <path d="M-13 33C-13.2 38-11 42.4-7.4 44.8" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.45} strokeLinecap="round" />
      <path d="M3.4 12.8C6.4 15.2 9 17.6 9.4 20.4C9.6 23.4 10.8 25.4 11.2 27.6C11.2 29 10 29.2 8.8 28.8L3.4 27.8Z" fill="#f5e6c0" stroke="#a18c5f" strokeWidth={0.3} />
      <CoveredPickup y={13.8} ring="#f5e6c0" cover="#dfe4ea" />
      <CoveredPickup y={23.8} ring="#f5e6c0" cover="#dfe4ea" />
      <BridgeAndTailpiece y={30} />
      <RoundKnobs at={[[12.4, 32.4, 1.4], [8, 35.4, 1.4], [12.4, 38.8, 1.4], [8, 41.8, 1.4]]} fill="#e2a93f" stroke="#6f4407" />
      <circle cx={-6.6} cy={10.6} r={1.6} fill="#f5e6c0" stroke="#a18c5f" strokeWidth={0.3} />
      <path d="M-6.6 10.6L-5.9 9.6" stroke="#6f4407" strokeWidth={0.8} strokeLinecap="round" />
      <ThreeAndThreeHeadstock shape="M-1.9-35L-3.7-38.4L-4.1-49.6C-2.6-49.4-1.6-50.8 0-50.8C1.6-50.8 2.6-49.4 4.1-49.6L3.7-38.4L1.9-35Z" edge="#0b0d10" metal="#e5e9ee" />
      <GuitarNeck bottom={12.8} top={-35} wood="#f5e6c0" fretboard="#4a2a1a" markShape="trapezoid" strings={6} bridgeY={31} scale={65} fretCount={22} />
      <GuitarStandRests y={46} reach={7} />
    </g>
  );
}
