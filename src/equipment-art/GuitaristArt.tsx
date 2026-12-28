import { useId } from "react";
import CharacterHead from "./CharacterHead";
import { characters, type CharacterId, type Look } from "./characters";
import { Body, GuitarArms, GuitarStrap, Head, PersonDefs, Sleeves } from "./PersonParts";

/** Guitarists in plots from before there were characters. */
const original: Look = {
  skin: { light: "#dba37c", face: "#d49a73", mid: "#c98a63", dark: "#b0714c", line: "#8f5638" },
  shirt: { light: "#5d7fa8", mid: "#38587f", dark: "#1f3552", sleeve: "#41648d", seam: "#1b2f4a" },
  hair: { shades: ["#6b4630", "#3f271a", "#21130c"], strands: "#8a5f43" },
};

/** Guitarist from above, facing the audience at the bottom. The guitar is tilted up to stay readable. */
export default function GuitaristArt({ character }: { character?: CharacterId }) {
  const id = useId();
  const look: Look = character ? characters[character] : original;
  const { skin, hair } = look;

  return (
    <g>
      <PersonDefs id={id} look={look} />
      <defs>
        <radialGradient id={`${id}burst`} cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor="#f0b44c" />
          <stop offset="0.5" stopColor="#c9641f" />
          <stop offset="1" stopColor="#45130a" />
        </radialGradient>
        <linearGradient id={`${id}neck`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b4326" />
          <stop offset="1" stopColor="#3a2112" />
        </linearGradient>
      </defs>

      <Body id={id} look={look} />
      <GuitarStrap look={look} />

      <g transform="translate(-9 18) rotate(-9)">
        <path
          d="M-17-4C-18-11-9-12-5-8.5C-1-6 3-8 7-11C10-13 13-10 10-7C8-5 8-3 9 0C8 3 8 4 10 6C12 9 8 11 5 9C1 6-1 7-5 9C-11 12-18 9-17 2Q-15.6-1-17-4Z"
          transform="translate(1 2)"
          fill="#0b1220"
          opacity={0.3}
        />
        <path
          d="M-17-4C-18-11-9-12-5-8.5C-1-6 3-8 7-11C10-13 13-10 10-7C8-5 8-3 9 0C8 3 8 4 10 6C12 9 8 11 5 9C1 6-1 7-5 9C-11 12-18 9-17 2Q-15.6-1-17-4Z"
          fill={`url(#${id}burst)`}
          stroke="#2a0c06"
          strokeWidth={0.5}
        />
        <path d="M-9 3C-6 1 4 2 8 3C7 5 8 6 7 7C3 5-1 4-5 7C-8 8-11 6-9 3Z" fill="#f5f0e2" />
        <rect x={7} y={-2} width={43} height={4} fill={`url(#${id}neck)`} />
        {[11, 15, 19, 22.6, 26, 29.2, 32.2, 35, 37.8, 40.4, 43, 45.6].map((x) => (
          <line key={x} x1={x} x2={x} y1={-2} y2={2} stroke="#d5dae1" strokeWidth={0.35} />
        ))}
        <path d="M50-2.2C53-4.6 60-4.4 61-2C61.4 0 57 2.6 50 2.2Z" fill="#dcae6d" stroke="#7c5426" strokeWidth={0.4} />
        {[52.5, 54.6, 56.7, 58.8].map((x) => (
          <circle key={x} cx={x} cy={-4.6} r={0.8} fill="#e5e7eb" stroke="#6b7280" strokeWidth={0.25} />
        ))}
        {[-4, 0.5, 5].map((x) => (
          <rect key={x} x={x} y={-2.6} width={1.9} height={5.2} rx={0.8} fill="#fdfbf4" stroke="#9ca3af" strokeWidth={0.25} />
        ))}
        <rect x={-10} y={-2.6} width={2.8} height={5.2} rx={0.6} fill="#cfd5dd" stroke="#6b7280" strokeWidth={0.3} />
        {[-1.4, -0.7, 0, 0.7, 1.4].map((y) => (
          <line key={y} x1={-9} x2={52} y1={y} y2={y} stroke="#eef1f5" strokeWidth={0.18} />
        ))}
        <circle cx={-3} cy={5} r={0.9} fill="#fffdf6" stroke="#9ca3af" strokeWidth={0.2} />
      </g>

      <GuitarArms id={id} look={look} />
      <Sleeves id={id} look={look} />
      <CharacterHead id={id} character={character}>
        <Head id={id} skin={skin} strands={hair.strands} />
      </CharacterHead>
    </g>
  );
}
