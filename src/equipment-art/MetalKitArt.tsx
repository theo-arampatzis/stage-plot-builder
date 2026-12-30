import { useId } from "react";
import { Cymbal, Drum, DrumDefs, KickDrum, StandLegs, Throne } from "./DrumParts";
import { chrome, type DrumFinish } from "./drumFinish";

const stand = { edge: "#5d6673", shine: "#f1f4f7" };

const twoWoods: DrumFinish = {
  shell: [[0, "#b08a55"], [0.25, "#ecd09a"], [0.45, "#fbeac4"], [0.7, "#e3c189"], [1, "#a17a45"]],
  hoop: chrome,
  kickHoop: [[0, "#4a2f1d"], [0.4, "#94684a"], [1, "#3f2716"]],
  stand,
  cymbal: ["#ebe1c8", "#c5b38d", "#8b7a55"],
  kickSkin: ["#ffffff", "#dfe3ea"],
};

function Bar({ d, width = 4 }: { d: string; width?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} transform="translate(1.4 3)" stroke="#0b1220" strokeWidth={width} opacity={0.22} />
      <path d={d} stroke="#59626f" strokeWidth={width} />
      <path d={d} stroke="#c3cad3" strokeWidth={width - 1} />
      <path d={d} transform="translate(-0.3 -0.6)" stroke="#f8fafc" strokeWidth={width * 0.25} />
    </g>
  );
}

/** Large kit with two bass drums on a rack, about 220 × 155 cm. The drummer sits at the top, facing the audience. */
export default function MetalKitArt() {
  const id = useId();
  const walnut = `url(#${id}walnut)`;

  return (
    <g>
      <DrumDefs id={id} finish={twoWoods} />
      <linearGradient id={`${id}walnut`}>
        <stop offset="0" stopColor="#4a2f1d" />
        <stop offset="0.42" stopColor="#99704f" />
        <stop offset="1" stopColor="#442a19" />
      </linearGradient>
      <StandLegs x={18} y={-36} r={21} turn={35} stand={stand} />
      <StandLegs x={56} y={-38} r={21} turn={20} stand={stand} />
      <Throne id={id} y={-62} stand={stand} />
      {[-1, 1].map((side) => (
        <g key={side}>
          <Bar d={`M${side * 84} -8L${side * 104} 34`} width={5} />
          <rect x={side * 104 - 3.4} y={31} width={6.8} height={7} rx={1.6} fill="#15181c" />
        </g>
      ))}
      <KickDrum id={id} x={-32} y={8} r={28} length={46} turn={12} stripe={walnut} port="#7a5a3e" feet="#f1f4f7" />
      <KickDrum id={id} x={32} y={8} r={28} length={46} turn={-12} stripe={walnut} port="#7a5a3e" feet="#f1f4f7" />
      {[-1, 1].map((side) => (
        <g key={side}>
          <Bar d={`M${side * 7} 24V62`} width={4.4} />
          <rect x={side * 7 - 3.2} y={60} width={6.4} height={7} rx={1.4} fill="#15181c" />
          <Bar d={`M${side * 7} 25L${side * 66} 18L${side * 92} -14`} />
        </g>
      ))}
      <Bar d="M-7 25H7" />
      <Drum id={id} x={-56} y={-30} r={20.5} depth={15} lugs={8} stripe={walnut} legs />
      <Drum id={id} x={18} y={-36} r={17.5} depth={7} lugs={8} shell={walnut} />
      <Drum id={id} x={-34} y={-1} r={16.5} depth={10} stripe={walnut} />
      <Drum id={id} x={32} y={-1} r={13} depth={9} stripe={walnut} />
      <Drum id={id} x={0} y={3} r={15} depth={9} stripe={walnut} />
      <Cymbal id={id} x={56} y={-38} r={17.5} turn={25} />
      <Cymbal id={id} x={-88} y={-34} r={23} turn={10} />
      <Cymbal id={id} x={88} y={-34} r={17} turn={60} />
      <Cymbal id={id} x={-97} y={2} r={20} turn={-30} china />
      <Cymbal id={id} x={96} y={0} r={19.5} turn={30} holes />
      <Cymbal id={id} x={-65} y={17} r={20.5} turn={40} darkBell />
      <Cymbal id={id} x={63} y={17} r={20.5} turn={-20} darkBell />
      <Cymbal id={id} x={-17} y={20} r={9} turn={10} />
      <Cymbal id={id} x={16} y={20} r={9} turn={-30} />
      <Cymbal id={id} x={0} y={27} r={8} turn={50} />
    </g>
  );
}
