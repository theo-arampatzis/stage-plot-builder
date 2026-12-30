import { useId } from "react";
import { Drum, DrumDefs, StandLegs } from "./DrumParts";
import type { DrumFinish } from "./drumFinish";

const stand = { edge: "#5d6673", shine: "#f1f4f7" };

const brass: DrumFinish = {
  shell: [[0, "#8a6420"], [0.14, "#f7e6a8"], [0.3, "#b98a34"], [0.5, "#fdf3c4"], [0.62, "#c79a45"], [0.8, "#6b4a16"], [1, "#caa04c"]],
  hoop: [[0, "#a87c2c"], [0.4, "#fff3bf"], [1, "#94691f"]],
  kickHoop: [[0, "#a87c2c"], [1, "#94691f"]],
  stand,
  cymbal: ["#f7ebb4", "#dcc67c", "#a98d45"],
  kickSkin: ["#ffffff", "#dfe3ea"],
};

/** Timbales with a cowbell on a stand. The player is at the top. */
export default function TimbalesArt() {
  const id = useId();

  return (
    <g>
      <DrumDefs id={id} finish={brass} />
      <StandLegs x={0} y={4} r={29} turn={180} stand={stand} />
      <rect x={-7} y={-3} width={14} height={6} rx={1.4} fill="#1b1e23" />
      {[[-20.5, 17.5], [20.5, 18.5]].map(([x, r]) => (
        <g key={x}>
          <Drum id={id} x={x} y={-4} r={r} depth={13} />
          {[5.4, 7, 8.6].map((y) => (
            <g key={y} fill="none">
              <path d={`M${x - r + 0.6} ${y}A${r} ${r} 0 0 0 ${x + r - 0.6} ${y}`} transform="translate(0 -4)" stroke="#6b4a16" strokeWidth={0.7} opacity={0.6} />
              <path d={`M${x - r + 0.6} ${y - 0.5}A${r} ${r} 0 0 0 ${x + r - 0.6} ${y - 0.5}`} transform="translate(0 -4)" stroke="#fff6d2" strokeWidth={0.4} />
            </g>
          ))}
        </g>
      ))}
      <path d="M0 -4V-16" stroke="#8b95a3" strokeWidth={1.6} />
      <path d="M-4.4 -28H4.4L7 -16.4Q0 -14.6 -7 -16.4Z" fill="#24272d" stroke="#050607" strokeWidth={0.5} />
      <path d="M-3.4 -27H-1.4L-3 -17" fill="none" stroke="#6b7480" strokeWidth={0.7} />
      <ellipse cy={-16.4} rx={7} ry={1.7} fill="#050607" />
      {[["M-24 -13L20 3", "#d9b373"], ["M-22 -17L24 -2", "#e6c388"]].map(([d, color]) => (
        <g key={d} strokeLinecap="round">
          <path d={d} transform="translate(0.6 1.2)" stroke="#0b1220" strokeWidth={1.7} opacity={0.25} />
          <path d={d} stroke="#8a6532" strokeWidth={1.8} />
          <path d={d} stroke={color} strokeWidth={1.2} />
        </g>
      ))}
    </g>
  );
}
