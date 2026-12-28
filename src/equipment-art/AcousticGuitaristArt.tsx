import { useId } from "react";
import AcousticGuitar from "./AcousticGuitar";
import CharacterHead from "./CharacterHead";
import { characters, type CharacterId, type Look } from "./characters";
import { Body, GuitarArms, GuitarStrap, Head, PersonDefs, Sleeves } from "./PersonParts";

/** Acoustic guitarists in plots from before there were characters. */
const original: Look = {
  skin: { light: "#f3cdb0", face: "#efc3a4", mid: "#e4b08d", dark: "#cf9470", line: "#ad7350" },
  shirt: { light: "#8a94a3", mid: "#5d6775", dark: "#353c47", sleeve: "#6b7584", seam: "#2b313b" },
  hair: { shades: ["#d0713a", "#a14c1e", "#662a0d"], strands: "#eb9a63" },
};

/** Acoustic guitarist from above, facing the audience at the bottom. The guitar is tilted up to stay readable. */
export default function AcousticGuitaristArt({ character }: { character?: CharacterId }) {
  const id = useId();
  const look: Look = character ? characters[character] : original;
  const { skin, hair } = look;

  return (
    <g>
      <PersonDefs id={id} look={look} />
      <Body id={id} look={look} />
      <GuitarStrap look={look} />
      <g transform="translate(11.7 15) rotate(80) scale(0.85)">
        <AcousticGuitar />
      </g>
      <GuitarArms id={id} look={look} />
      <Sleeves id={id} look={look} />
      <CharacterHead id={id} character={character}>
        <Head id={id} skin={skin} strands={hair.strands} />
      </CharacterHead>
    </g>
  );
}
