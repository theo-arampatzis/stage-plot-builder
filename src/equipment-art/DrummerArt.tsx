import { useId } from "react";
import CharacterHead from "./CharacterHead";
import { characters, type CharacterId, type Look } from "./characters";
import { Arm, Body, PersonDefs, Shoe, Sleeves } from "./PersonParts";

/** Seated drummer from above, without a stool: both drum kits already include one. */
export default function DrummerArt({ character = "malik" }: { character?: CharacterId }) {
  const id = useId();
  const look: Look = characters[character];
  const { skin } = look;

  return (
    <g>
      <PersonDefs id={id} look={look} />
      <Body
        id={id}
        look={look}
        legs={[-1, 1].map((side) => (
          <g key={side} transform={`translate(${side * 8} 25) rotate(${side * -5})`}>
            <g transform="translate(0 2)">
              <Shoe />
            </g>
            <path d="M-5.6-16H5.6L5 0Q0 4.6-5 0Z" fill="#3b4d6b" stroke="#25324a" strokeWidth={0.5} />
            <path d="M-3.4-1Q0 1.6 3.4-1" fill="none" stroke="#25324a" strokeWidth={0.5} />
          </g>
        ))}
      />

      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <Arm look={look} d="M24 1C33 7 32 17 22 23" slimD="M19 1C27 6 29 16 22 23" />
          <g transform="translate(20.6 24) rotate(-22)">
            <path d="M0-7V27" transform="translate(1.4 1.6)" stroke="#0b1220" strokeWidth={1.8} strokeLinecap="round" opacity={0.25} />
            <path d="M0-7V25" stroke="#8a5a24" strokeWidth={2.3} strokeLinecap="round" />
            <path d="M0-7V25" stroke="#edc88c" strokeWidth={1.5} strokeLinecap="round" />
            <ellipse cy={26.6} rx={1.4} ry={2.2} fill="#f6dcae" stroke="#8a5a24" strokeWidth={0.4} />
            <g fill={skin.face} stroke={skin.line} strokeWidth={0.35}>
              {[-4.4, -2.1, 0.2, 2.5].map((y) => (
                <rect key={y} x={-3.7} y={y} width={7.4} height={2.3} rx={1.1} />
              ))}
            </g>
          </g>
        </g>
      ))}

      <Sleeves id={id} look={look} />
      <CharacterHead id={id} character={character} />
    </g>
  );
}
