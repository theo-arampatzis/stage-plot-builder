import { useId } from "react";
import { MalletKeyboard } from "./MalletKeyboard";
import { getMalletRows } from "./mallets";

const width = 208;
const rows = getMalletRows({ naturals: 31, first: "A", width, naturalLength: [44, 20], sharpLength: [37, 17] });

/** Marimba, about 220 cm wide. The player is at the top. */
export default function MarimbaArt() {
  return (
    <MalletKeyboard
      id={useId()}
      rows={rows}
      width={width}
      back={[45, 21]}
      front={[37, 17]}
      bar={["#6d2a26", "#8d3f37", "#7a312b", "#4c1a18"]}
      barEdge="#2a0c0b"
      wood={["#7b3a22", "#a2553a", "#8a432a", "#9a4e33", "#6d311d"]}
      woodEdge="#3b170c"
      tube={["#8d7a52", "#e3d2a5", "#b9a677", "#75643f"]}
      tubes={36}
    />
  );
}
