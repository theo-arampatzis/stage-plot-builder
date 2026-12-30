import { useId } from "react";
import { BridgeAndTailpiece, CoveredPickup, ThreeAndThreeHeadstock } from "./ElectricGuitarParts";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { RoundKnobs } from "./HardwareParts";

const body =
  "M-2.4 12.6C-3.6 14.4-5.6 14.6-7.2 13.2C-8.6 11.8-8.2 9.6-7.8 7.9C-10.4 8.6-13 13-12.8 17.6C-12.6 21.6-10.2 23.4-10.3 27C-10.4 31.4-15.8 33.4-15.8 39.6C-15.6 47-7.6 50.3 0.6 50.3C9.6 50.2 17.2 46.4 17.1 38.8C16.8 33.2 12 31 11.8 26.4C11.8 23.2 14.4 21.2 14 17C13.6 13.2 12 10.4 9.6 9.3C10 11 9.8 12.8 8.4 14C6.8 15.2 4.6 14.6 3 12.6Z";

/** Electric guitar with two curved, pointed horns, on a stand. */
export default function DoubleCutGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d1443c" />
          <stop offset="0.45" stopColor="#a8232a" />
          <stop offset="1" stopColor="#5f0f17" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
      </defs>
      <GuitarStand y={47} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#3d070b" strokeWidth={0.6} />
      <g clipPath={`url(#${id}clip)`} fill="none" stroke="#5f0f17" strokeWidth={0.45} opacity={0.5}>
        <path d="M-11 12C-12 26-9 38-12 50M-8 34C-9 40-6 46-8 51M-3 37C-2 42-4 46-2 51M4 37C3 42 6 46 4 51M13 14C11 26 15 36 13 48" />
      </g>
      <path d="M-8.8 10.4C-11.2 13.4-11.6 18-10 22M-8.6 28C-9.4 32.4-13.8 34.4-13.8 39.8M10.8 11.6C12.8 14.6 13 18 11.4 21.6M10.4 28C11 32 15 34.4 15.2 38.8" fill="none" stroke="#f0857b" strokeWidth={0.5} opacity={0.75} strokeLinecap="round" />
      <path
        d="M-2.6 13.4C-4 15.8-6 16.8-8 16.7C-6.6 19-5.6 21-5.7 24C-5.6 27-5.8 30-5.8 32.6C-2 30.6 4 31.4 7.4 32.6C9 33 10.8 33 11.2 32.2C9.8 30 9.4 27 10.2 24C11 21 11.2 17.6 9.7 14.4C8.4 16.6 5.6 16.6 3 14.2Z"
        fill="#17191d"
        stroke="#cbd2db"
        strokeWidth={0.3}
      />
      <CoveredPickup y={15.2} ring="#23272e" cover="#dfe4ea" />
      <CoveredPickup y={24.4} ring="#23272e" cover="#dfe4ea" />
      <BridgeAndTailpiece y={30} />
      <circle cx={11} cy={35} r={1.5} fill="#15181c" stroke="#59626f" strokeWidth={0.3} />
      <path d="M11 35L12 34.2" stroke="#f5e6c0" strokeWidth={0.8} strokeLinecap="round" />
      <RoundKnobs at={[[9.4, 39.6, 1.35], [13.6, 39.2, 1.35], [8.4, 44, 1.35], [12.6, 43.8, 1.35]]} fill="#23272e" stroke="#cbd2db" />
      <ThreeAndThreeHeadstock shape="M-1.9-35L-3.7-38.4L-4.1-49.6C-2.6-49.4-1.6-50.8 0-50.8C1.6-50.8 2.6-49.4 4.1-49.6L3.7-38.4L1.9-35Z" edge="#0b0d10" metal="#e5e9ee" />
      <GuitarNeck bottom={13.6} top={-35} wood="#8d2a22" fretboard="#5a3420" markShape="trapezoid" strings={6} bridgeY={31} scale={65} fretCount={22} />
      <GuitarStandRests y={48} reach={7} />
    </g>
  );
}
