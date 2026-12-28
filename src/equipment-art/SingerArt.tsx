import { useId } from "react";
import CharacterHead from "./CharacterHead";
import { characters, type CharacterId, type Look } from "./characters";
import { Arm, Body, PersonDefs, Sleeves } from "./PersonParts";

/** Singer from above with a handheld mic, facing the audience at the bottom. The mic is drawn oversized. */
export default function SingerArt({ character = "ruby" }: { character?: CharacterId }) {
  const id = useId();
  const look: Look = characters[character];
  const { skin } = look;

  return (
    <g>
      <PersonDefs id={id} look={look} />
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

      <Body id={id} look={look} />

      <Arm look={look} d="M24 1C31 5 36 11 43 13" slimD="M19 1C27 5 35 11 43 13" />
      <g fill={skin.face} stroke={skin.line} strokeWidth={0.35}>
        {[-34, -14, 6, 26].map((angle) => (
          <rect key={angle} x={2} y={-1.1} width={7.4} height={2.2} rx={1.1} transform={`translate(44 13.4) rotate(${angle + 10})`} />
        ))}
        <rect x={0} y={-1.2} width={6} height={2.4} rx={1.2} transform="translate(43 12) rotate(-78)" />
        <circle cx={44.4} cy={13.4} r={3.7} stroke="none" />
      </g>

      <Arm look={look} d="M-24 1C-31 9-29 18-21 21L-12 24" slimD="M-19 1C-26 8-26 17-20 20.6L-12 24" />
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

      <Sleeves id={id} look={look} />
      <CharacterHead id={id} character={character} />
    </g>
  );
}
