import { useId } from "react";
import CharacterHead from "./CharacterHead";
import { characters, type CharacterId, type Look } from "./characters";
import { Arm, Body, PersonDefs, Sleeves } from "./PersonParts";

/** Someone without an instrument, to place next to any of them. */
export default function MusicianArt({ character = "zola" }: { character?: CharacterId }) {
  const id = useId();
  const look: Look = characters[character];
  const { skin } = look;

  return (
    <g>
      <PersonDefs id={id} look={look} />
      <Body id={id} look={look} />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <Arm look={look} d="M24 1C27.6 7 28 12 25.6 17" slimD="M19 1C22.4 7 22.6 12 21 17.4" />
          <g
            transform={look.isSlim ? "translate(-0.4 2.6) scale(0.86)" : undefined}
            fill={skin.face}
            stroke={skin.line}
            strokeWidth={0.35}
          >
            <rect x={-1} y={0} width={2.1} height={5} rx={1} transform="translate(22.4 17.6) rotate(24)" />
            {[-2.4, -0.4, 1.6].map((x) => (
              <rect key={x} x={x - 1} y={1} width={2.1} height={6} rx={1} transform="translate(25.4 18) rotate(10)" />
            ))}
            <circle cx={25.2} cy={18.4} r={3.5} stroke="none" />
          </g>
        </g>
      ))}
      <Sleeves id={id} look={look} />
      <CharacterHead id={id} character={character} />
    </g>
  );
}
