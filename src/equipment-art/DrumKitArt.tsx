import { useId } from "react";
import { Cymbal, Drum, DrumDefs, KickDrum, StandLegs, Throne } from "./DrumParts";
import type { DrumFinish } from "./drumFinish";

const stand = { edge: "#1b1e23", shine: "#59626f" };

const black: DrumFinish = {
  shell: [[0, "#08090b"], [0.2, "#15181c"], [0.3, "#8b95a3"], [0.36, "#23272d"], [0.62, "#0d0f12"], [0.78, "#4b5563"], [0.84, "#121417"], [1, "#050607"]],
  hoop: [[0, "#0d0f12"], [0.3, "#59626f"], [0.5, "#1b1e23"], [1, "#08090b"]],
  kickHoop: [[0, "#0d0f12"], [0.35, "#4b5563"], [0.6, "#15181c"], [1, "#08090b"]],
  stand,
  cymbal: ["#f7ebb4", "#dcc67c", "#a98d45"],
  kickSkin: ["#f1f2f4", "#bfc3c9"],
};

/** Five-piece drum kit, about 170 × 145 cm. The drummer sits at the top, facing the audience. */
export default function DrumKitArt() {
  const id = useId();

  return (
    <g>
      <DrumDefs id={id} finish={black} />
      <StandLegs x={60} y={-26} r={22} turn={20} stand={stand} />
      <StandLegs x={55} y={18} r={27} turn={50} stand={stand} />
      <StandLegs x={-57} y={18} r={30} turn={10} stand={stand} />
      <StandLegs x={27} y={-34} r={22} turn={35} stand={stand} />
      <Throne id={id} y={-54} stand={stand} />
      <KickDrum id={id} x={0} y={6} r={28} length={40} feet="#f1f4f7" />
      <Drum id={id} x={-43} y={-26} r={20.5} depth={16} lugs={8} legs />
      <Drum id={id} x={26} y={-35} r={18} depth={7} lugs={8} />
      <path d="M-4 14V0M4 14V0" stroke="#1b1e23" strokeWidth={3} strokeLinecap="round" />
      <Drum id={id} x={-18} y={-5} r={16.5} depth={11} />
      <Drum id={id} x={17} y={-5} r={15} depth={11} />
      <Cymbal id={id} x={60} y={-26} r={18} turn={25} />
      <Cymbal id={id} x={54} y={19} r={21} turn={-20} />
      <Cymbal id={id} x={-58} y={19} r={25} turn={40} />
    </g>
  );
}
