import { useId } from "react";
import { GuitarNeck, GuitarStand, GuitarStandRests } from "./GuitarParts";
import { Headstock, Humbucker, Knobs, TuneBridge } from "./ElectricGuitarParts";

const body =
  "M-3 10C-5.6 10 -7 6 -11.8 -0.6C-14.6 4.4 -12 10 -11.8 14C-11.6 19 -15.6 21.4 -16.8 27C-18.6 36.5 -11.6 44 0 44C11.6 44 18.6 36.5 16.8 27C15.6 21.4 11.6 19 11.8 14C12 10 14.6 4.4 11.8 -0.6C7 6 5.6 10 3 10Z";

/** Electric guitar with two sharp horns, on a stand. */
export default function DoubleCutGuitarArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e25a4d" />
          <stop offset="0.5" stopColor="#a91f22" />
          <stop offset="1" stopColor="#5c0d12" />
        </linearGradient>
      </defs>
      <GuitarStand y={42} />
      <path d={body} transform="translate(2 2.5)" fill="#0b1220" opacity={0.25} />
      <path d={body} fill={`url(#${id}body)`} stroke="#3d070b" strokeWidth={0.6} />
      <path d="M-11.8 3.6C-11.4 8-9.8 11-10.2 15" fill="none" stroke="#ffffff" strokeWidth={0.8} opacity={0.5} strokeLinecap="round" />
      <path
        d="M-4.4 12.4C-7 11.6-8 9-10.4 5C-9.8 10-9.4 14-9 18C-10 21-11.6 23-10 25.6C-7.6 27-6 24 0 24C6 24 7.6 27 10 25.6C11.6 23 10 21 9 18C9.4 14 9.8 10 10.4 5C8 9 7 11.6 4.4 12.4Z"
        fill="#1b1e23"
        stroke="#0b0d10"
        strokeWidth={0.35}
      />
      <Humbucker y={15.6} metal="#dfe4ea" />
      <Humbucker y={25.4} metal="#dfe4ea" />
      <TuneBridge y={30} metal="#dfe4ea" />
      <Knobs at={[[8.4, 29.4], [12.6, 28.4], [8, 34.6], [12.4, 33.4]]} fill="#23272e" stroke="#dfe4ea" />
      <Headstock />
      <GuitarNeck bottom={12} top={-35} wood="#6b2f17" fretboard="#3a2015" strings={6} bridgeY={31} />
      <GuitarStandRests y={43} />
    </g>
  );
}
