import { useId } from "react";
import { Cymbal, Drum, DrumDefs, KickDrum, StandLegs, Throne } from "./DrumParts";
import { chrome, type DrumFinish } from "./drumFinish";

const stand = { edge: "#5d6673", shine: "#f1f4f7" };

const maple: DrumFinish = {
  shell: [[0, "#a87a45"], [0.22, "#e0b981"], [0.42, "#f6dcae"], [0.65, "#dcb277"], [1, "#94683a"]],
  hoop: chrome,
  kickHoop: [[0, "#a67640"], [0.4, "#f0d09c"], [1, "#94683a"]],
  stand,
  cymbal: ["#e6dcc3", "#bdac88", "#857552"],
  kickSkin: ["#f4efe2", "#d3cab6"],
};

/** Small four-piece kit, about 150 × 135 cm. The drummer sits at the top, facing the audience. */
export default function JazzKitArt() {
  const id = useId();

  return (
    <g>
      <DrumDefs id={id} finish={maple} />
      <linearGradient id={`${id}copper`}>
        <stop offset="0" stopColor="#3d1b10" />
        <stop offset="0.4" stopColor="#8f4c33" />
        <stop offset="1" stopColor="#35160c" />
      </linearGradient>
      <StandLegs x={50} y={-28} r={21} turn={25} stand={stand} />
      <StandLegs x={45} y={16} r={27} turn={62} stand={stand} />
      <StandLegs x={-52} y={17} r={29} turn={5} stand={stand} />
      <StandLegs x={20} y={-32} r={21} turn={35} stand={stand} />
      <Throne id={id} y={-52} stand={stand} />
      <KickDrum id={id} x={-2} y={8} r={23} length={34} feet="#f1f4f7" />
      <Drum id={id} x={-37} y={-24} r={18} depth={15} legs />
      <Drum id={id} x={20} y={-32} r={17.5} depth={7} lugs={8} shell={`url(#${id}copper)`} />
      <path d="M44 14L22 2" stroke="#7b8593" strokeWidth={2.6} strokeLinecap="round" />
      <Drum id={id} x={6} y={-1} r={15} depth={9} />
      <Cymbal id={id} x={50} y={-28} r={17.5} turn={25} />
      <Cymbal id={id} x={46} y={17} r={22} turn={-20} />
      <Cymbal id={id} x={-52} y={19} r={27} turn={40} darkBell />
    </g>
  );
}
