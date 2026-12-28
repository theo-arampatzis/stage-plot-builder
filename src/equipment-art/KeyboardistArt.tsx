import { useId } from "react";
import CharacterHead from "./CharacterHead";
import { characters, type CharacterId, type Look } from "./characters";
import { Arm, Body, Head, PersonDefs, Shoe, Sleeves } from "./PersonParts";

/** Keyboard players in plots from before there were characters. */
const original: Look = {
  skin: { light: "#c48a62", face: "#bb8058", mid: "#ab714b", dark: "#8c5636", line: "#6b3f26" },
  shirt: { light: "#9a83c4", mid: "#6c559b", dark: "#40305f", sleeve: "#7962a8", seam: "#33254f" },
  hair: { shades: ["#4a3a35", "#271c19", "#120c0a"], strands: "#7b625a" },
};

/** Keyboard player from above, reaching forward to an instrument below. The feet stay behind its edge. */
export default function KeyboardistArt({ character }: { character?: CharacterId }) {
  const id = useId();
  const look: Look = character ? characters[character] : original;
  const { skin, hair } = look;

  return (
    <g>
      <PersonDefs id={id} look={look} />
      <Body
        id={id}
        look={look}
        legs={[-9, 9].map((x) => (
          <g key={x} transform={`translate(${x} 11)`}>
            <Shoe />
          </g>
        ))}
      />

      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <Arm look={look} d="M24 1C31 9 29 19 20 28" slimD="M19 1C25 9 25 19 20 28" />
          <g transform="translate(18.6 30) rotate(8)" fill={skin.face} stroke={skin.line} strokeWidth={0.35}>
            <rect x={-1.1} y={0} width={2.2} height={6.4} rx={1.1} transform="translate(-3 -1) rotate(48)" />
            {[-3, -1, 1, 3].map((x) => (
              <rect key={x} x={x - 1} y={1} width={2} height={Math.abs(x) === 1 ? 8 : 6.8} rx={1} />
            ))}
            <ellipse rx={4} ry={3.8} stroke="none" />
          </g>
        </g>
      ))}

      <Sleeves id={id} look={look} />
      <CharacterHead id={id} character={character}>
        <Head
          id={id}
          skin={skin}
          strands={hair.strands}
          behind={
            <>
              <circle cy={-14} r={5.4} fill={`url(#${id}hair)`} />
              <path d="M-3.6-15Q0-19 3.6-15M-3.4-13Q0-17 3.4-13" fill="none" stroke="#7b625a" strokeWidth={0.5} />
            </>
          }
        />
      </CharacterHead>
    </g>
  );
}
