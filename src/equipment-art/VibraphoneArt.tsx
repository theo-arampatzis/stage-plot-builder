import { useId } from "react";
import { MalletKeyboard } from "./MalletKeyboard";
import { getMalletRows } from "./mallets";

const width = 134;
const rows = getMalletRows({ naturals: 22, first: "F", width, naturalLength: [37, 23], sharpLength: [31, 20] });

/** Vibraphone, about 145 cm wide. The player is at the top. */
export default function VibraphoneArt() {
  const id = useId();

  return (
    <g>
      {/* The pedal, on the side of the player. */}
      <path d="M-13 -44Q0 -48 13 -44L12 -41Q4 -42 1.6 -36V-28H-1.6V-36Q-4 -42 -12 -41Z" fill="#33363c" stroke="#0d0f12" strokeWidth={0.5} />
      <MalletKeyboard
        id={id}
        rows={rows}
        width={width}
        back={[38, 24]}
        front={[31, 20]}
        bar={["#f4f5f6", "#dcdfe2", "#c9cdd2"]}
        barEdge="#7b8593"
        wood={["#23262b", "#3a3f47", "#26292f", "#1b1e23"]}
        woodEdge="#08090b"
        tube={["#7b8593", "#f1f4f7", "#c3cad3", "#6d7785"]}
        tubes={24}
      />
    </g>
  );
}
