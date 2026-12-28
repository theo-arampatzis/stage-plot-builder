import { useId } from "react";
import CharacterHead from "./CharacterHead";
import { characters, type CharacterId, type Look } from "./characters";
import { Body, GuitarArms, GuitarStrap, Head, PersonDefs, Sleeves } from "./PersonParts";

/** Bassists in plots from before there were characters. */
const original: Look = {
  skin: { light: "#e8b48f", face: "#e0aa84", mid: "#d49a72", dark: "#bb7c55", line: "#965d3e" },
  shirt: { light: "#6f9a76", mid: "#44704c", dark: "#25452d", sleeve: "#4f7d58", seam: "#1d3a25" },
  hair: { shades: ["#4b4f57", "#2c2f35", "#17191d"], strands: "" },
};
const bodyShape =
  "M-19-3C-20-11-11-13-6-9C-1-6 4-8 10-13C14-16 17-12 13-8C10-5 9-3 10 0C9 3 10 4 13 7C15 10 11 12 7 10C2 7-1 8-6 10C-13 13-20 10-19 2Q-17.4-0.5-19-3Z";

/** Bassist from above, facing the audience at the bottom. The bass is tilted up to stay readable. */
export default function BassistArt({ character }: { character?: CharacterId }) {
  const id = useId();
  const look: Look = character ? characters[character] : original;
  const { skin, hair } = look;

  return (
    <g>
      <PersonDefs id={id} look={look} />
      <defs>
        <linearGradient id={`${id}paint`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf3dc" />
          <stop offset="1" stopColor="#cdbb8d" />
        </linearGradient>
        <linearGradient id={`${id}neck`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b4326" />
          <stop offset="1" stopColor="#3a2112" />
        </linearGradient>
        <radialGradient id={`${id}hat`} cx="42%" cy="35%" r="70%">
          <stop offset="0" stopColor="#e2a03c" />
          <stop offset="0.7" stopColor="#b87318" />
          <stop offset="1" stopColor="#7d4a0b" />
        </radialGradient>
      </defs>

      <Body id={id} look={look} />
      <GuitarStrap look={look} />

      <g transform="translate(-10 18.6) rotate(-11)">
        <path d={bodyShape} transform="translate(1 2)" fill="#0b1220" opacity={0.3} />
        <path d={bodyShape} fill={`url(#${id}paint)`} stroke="#7c6a3c" strokeWidth={0.5} />
        <path d="M-7 3.4C-3 1.4 5 2 9 3C9 5 10 6 10 8C5 6 0 5.6-4 7.6C-7 8.6-10 6-7 3.4Z" fill="#5b2a1c" />
        <rect x={8} y={-1.9} width={56} height={3.8} fill={`url(#${id}neck)`} />
        {[13, 18, 22.8, 27.4, 31.8, 36, 40, 43.8, 47.4, 50.8, 54, 57, 60].map((x) => (
          <line key={x} x1={x} x2={x} y1={-1.9} y2={1.9} stroke="#d5dae1" strokeWidth={0.35} />
        ))}
        {[66.4, 69.2, 72, 74.8].map((x) => (
          <g key={x}>
            <line x1={x} x2={x} y1={-2} y2={-5} stroke="#9aa3b0" strokeWidth={0.7} />
            <ellipse cx={x} cy={-5.6} rx={1.1} ry={1.4} fill="#e5e7eb" stroke="#6b7280" strokeWidth={0.25} />
          </g>
        ))}
        <path d="M64-2.1C67-4.6 76-4.8 77.4-2C77.8 0.6 72 3.2 64 2.1Z" fill="#dcae6d" stroke="#7c5426" strokeWidth={0.4} />
        <rect x={-4.4} y={-3} width={3} height={6} rx={0.6} fill="#15181c" />
        <rect x={2.6} y={-3} width={3} height={6} rx={0.6} fill="#15181c" />
        <rect x={-13.4} y={-3} width={3.6} height={6} rx={0.6} fill="#cfd5dd" stroke="#6b7280" strokeWidth={0.3} />
        {[-1.35, -0.45, 0.45, 1.35].map((y) => (
          <line key={y} x1={-12} x2={67} y1={y} y2={y} stroke="#eef1f5" strokeWidth={0.32} />
        ))}
      </g>

      <GuitarArms id={id} look={look} />
      <Sleeves id={id} look={look} />
      <CharacterHead id={id} character={character}>
        <Head id={id} skin={skin} strands={hair.strands}>
          <path d="M-9.4 2Q-8.6 7-6 7.4Q0 9.6 6 7.4Q8.6 7 9.4 2Z" fill={`url(#${id}hair)`} />
          <path d="M-10.6 1C-11.6-8-6-13.4 0-13.4S11.6-8 10.6 1Q0 8-10.6 1Z" fill={`url(#${id}hat)`} />
          <path
            d="M0-7C-4-8-8-5-9 1M0-7C-3-5-5-1-5.6 3M0-7C-1-3-1.6 1-1.8 4.4M0-7C1-3 1.6 1 1.8 4.4M0-7C3-5 5-1 5.6 3M0-7C4-8 8-5 9 1M0-7C-2-9-4-11-5-12M0-7C2-9 4-11 5-12"
            fill="none"
            stroke="#7d4a0b"
            strokeWidth={0.5}
            opacity={0.7}
          />
          <path d="M-10.6 0Q0 7 10.6 0L10.4 3Q0 9.8-10.4 3Z" fill="#c88324" stroke="#7d4a0b" strokeWidth={0.4} />
        </Head>
      </CharacterHead>
    </g>
  );
}
