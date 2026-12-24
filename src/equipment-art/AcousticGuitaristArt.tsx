import { useId } from "react";
import AcousticGuitar from "./AcousticGuitar";
import { Body, GuitarArms, GuitarStrap, Head, PersonDefs, Sleeves, type Shirt, type Skin } from "./PersonParts";

const skin: Skin = { light: "#f3cdb0", face: "#efc3a4", mid: "#e4b08d", dark: "#cf9470", line: "#ad7350" };
const shirt: Shirt = { light: "#8a94a3", mid: "#5d6775", dark: "#353c47", sleeve: "#6b7584", seam: "#2b313b" };

/** Acoustic guitarist from above, facing the audience at the bottom. The guitar is tilted up to stay readable. */
export default function AcousticGuitaristArt() {
  const id = useId();

  return (
    <g>
      <PersonDefs id={id} skin={skin} shirt={shirt} hair={["#d0713a", "#a14c1e", "#662a0d"]} />
      <Body id={id} shirt={shirt} />
      <GuitarStrap />
      <g transform="translate(11.7 15) rotate(80) scale(0.85)">
        <AcousticGuitar />
      </g>
      <GuitarArms id={id} skin={skin} />
      <Sleeves shirt={shirt} />
      <Head id={id} skin={skin} strands="#eb9a63" />
    </g>
  );
}
