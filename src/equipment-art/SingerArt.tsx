import { useId } from "react";
import { Arm, Body, Head, PersonDefs, Sleeves, type Shirt, type Skin } from "./PersonParts";

const skin: Skin = { light: "#f0c3a0", face: "#eab995", mid: "#dfa680", dark: "#c98a64", line: "#a5694a" };
const shirt: Shirt = { light: "#d9607a", mid: "#b2364f", dark: "#741c31", sleeve: "#c04660", seam: "#5f1526" };

/** Singer from above with a handheld mic, facing the audience at the bottom. The mic is drawn oversized. */
export default function SingerArt() {
  const id = useId();

  return (
    <g>
      <PersonDefs id={id} skin={skin} shirt={shirt} hair={["#c98a45", "#96592a", "#5e3416"]} />
      <defs>
        <linearGradient id={`${id}mic`}>
          <stop offset="0" stopColor="#1c1f24" />
          <stop offset="0.4" stopColor="#6d7581" />
          <stop offset="1" stopColor="#131518" />
        </linearGradient>
        <radialGradient id={`${id}ball`} cx="36%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#b4bcc7" />
          <stop offset="1" stopColor="#4c5562" />
        </radialGradient>
      </defs>

      <Body id={id} shirt={shirt} />

      <Arm d="M24 1C31 5 36 11 43 13" skin={skin} />
      <g fill={skin.face} stroke={skin.line} strokeWidth={0.35}>
        {[-34, -14, 6, 26].map((angle) => (
          <rect key={angle} x={2} y={-1.1} width={7.4} height={2.2} rx={1.1} transform={`translate(44 13.4) rotate(${angle + 10})`} />
        ))}
        <rect x={0} y={-1.2} width={6} height={2.4} rx={1.2} transform="translate(43 12) rotate(-78)" />
        <circle cx={44.4} cy={13.4} r={3.7} stroke="none" />
      </g>

      <Arm d="M-24 1C-31 9-29 18-21 21L-12 24" skin={skin} />
      <g transform="translate(-9 25) rotate(42)">
        <path d="M-2.6-12L-1.8 11Q0 12.4 1.8 11L2.6-12Z" transform="translate(1.4 1.4)" fill="#0b1220" opacity={0.3} />
        <path d="M-2.6-12L-1.8 11Q0 12.4 1.8 11L2.6-12Z" fill={`url(#${id}mic)`} />
        <circle cy={-14.6} r={4.4} fill={`url(#${id}ball)`} />
        <path d="M-3-17.6L3-11.6M-4.2-15.6L1.4-10.4M-1.2-18.8L4.2-13.6M3-17.6L-3-11.6M4.2-15.6L-1.4-10.4M1.2-18.8L-4.2-13.6" stroke="#2c333d" strokeWidth={0.3} />
        <rect x={-4.5} y={-15.4} width={9} height={1.5} rx={0.7} fill="#dfe4ea" stroke="#5b6470" strokeWidth={0.3} />
        <g fill={skin.face} stroke={skin.line} strokeWidth={0.35}>
          {[-5, -2.5, 0, 2.5].map((y) => (
            <rect key={y} x={-3.6} y={y} width={7.2} height={2.5} rx={1.2} />
          ))}
        </g>
      </g>

      <Sleeves shirt={shirt} />
      <Head
        id={id}
        skin={skin}
        strands="#e6b070"
        behind={
          <>
            <path
              d="M-10-4C-17 0-18 9-14 16C-12 19-9 16-8 9H8C9 16 12 19 14 16C18 9 17 0 10-4C8-14-8-14-10-4Z"
              fill={`url(#${id}hair)`}
            />
            <path
              d="M-10-2C-14 3-15 9-13 15M-9 1C-11.6 6-12 10-11.4 15M10-2C14 3 15 9 13 15M9 1C11.6 6 12 10 11.4 15"
              fill="none"
              stroke="#e6b070"
              strokeWidth={0.5}
              strokeLinecap="round"
              opacity={0.7}
            />
          </>
        }
      />
    </g>
  );
}
