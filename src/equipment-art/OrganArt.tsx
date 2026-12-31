import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, Knobs, SynthBody, SynthKeys, Wood } from "./SynthParts";
import { boxes, grid, spread, type Point } from "./synthPaths";

const cream = ["#cfc8ae", "#f3edd8", "#fbf7e8"];
// From the lowest pipe to the highest: two brown, then white and black.
const caps = ["#5a3226", "#5a3226", "#f6f1de", "#f6f1de", "#1d1e22", "#f6f1de", "#1d1e22", "#1d1e22", "#f6f1de"];
const pulled = [6, 5, 6, 3.4, 1.6, 2.6, 1, 1.8, 3.6];
const drawbars = [-33, -13.4, 6.2, 25.8].flatMap((left, group) =>
  caps.map((color, i) => ({ color, x: left + i * 1.95, y: -14.4 + pulled[(i + group * 2) % 9] })),
);
const places = (color: string) => drawbars.filter((bar) => bar.color === color).map(({ x, y }): Point => [x, y]);

/** Drawbar organ with two rows of keys in a wooden case, about 118 cm wide. */
export default function OrganArt() {
  const id = useId();

  return (
    <SynthBody width={118} depth={56} stand={42}>
      <Shade id={`${id}wood`} down colors={["#6a2a1b", "#8d3f29", "#7a3422"]} />
      <Shade id={`${id}side`} colors={["#8d3f29", "#5e2417"]} />
      <Shade id={`${id}panel`} down colors={["#15161a", "#24262b"]} />
      <Shade id={`${id}step`} down colors={["#33363d", "#0b0c0f"]} />
      <rect x={-57} y={-27} width={114} height={54} fill={`url(#${id}panel)`} />

      <Wood x={-56} y={24} width={112} height={4} id={`${id}wood`} line="#3d150c" />
      <path d="M-56-28H56V-20.6H46Q44-20.6 44-18.6V-15.6H-36V-18.6Q-36-20.6-38-20.6H-56Z" fill={`url(#${id}wood)`} stroke="#3d150c" strokeWidth={0.3} />
      <path d="M-54-26Q-20-27 0-26T54-26M-54-23.6Q-20-22.6 0-23.6T54-23.4M-34-18Q-10-18.8 8-18T42-18" fill="none" stroke="#3d150c" strokeWidth={0.2} opacity={0.55} />
      <Wood x={-59} y={-28} width={3.2} height={56} id={`${id}side`} line="#3d150c" />
      <Wood x={55.8} y={-28} width={3.2} height={56} id={`${id}side`} line="#3d150c" />

      <path d={drawbars.map(({ x, y }) => `M${x.toFixed(2)}-15.4V${y.toFixed(2)}`).join("")} stroke="#6c727c" strokeWidth={0.6} />
      {[...new Set(caps)].map((color) => (
        <path key={color} d={boxes(places(color), 1.6, 1.5)} fill={color} stroke="#000" strokeWidth={0.2} />
      ))}

      <Knobs at={[[-53.4, -18], [-50.4, -18]]} r={1} />
      <rect x={-46.4} y={-19.4} width={8.4} height={4} rx={0.3} fill="#8fa3a8" stroke="#000" strokeWidth={0.4} />
      <path d="M-45.4-18.2h5M-45.4-17h3.4M-45.4-15.9" stroke="#2c3a3f" strokeWidth={0.35} />
      <Buttons at={grid([-54, -51.8, -49.6], [-14.8, -13.2])} width={1.6} height={0.8} color="#3a3f48" />
      <Buttons at={[[-46, -13.6]]} width={1.6} height={0.9} color="#e33b4e" />
      <Buttons at={[[-42.6, -12.6]]} width={3} height={1.4} color={cream[2]} />
      <Knobs at={[[-38, -13]]} r={1.1} />
      <Buttons at={grid(spread(44.6, 53.4, 5), [-7.8])} width={1.8} height={1.6} color={cream[2]} />
      <Knobs at={grid(spread(46.4, 54, 5), [-17.6, -14.6])} r={0.7} />
      <g fill="#ff5a3c">
        {[...grid(spread(46.4, 54, 5), [-11.6]), ...grid([-53.8, -51.4, -49], [-9.4, 12.4]), ...grid([-53.8, -51.4], [15])].map(([x, y]) => (
          <circle key={`${x},${y}`} cx={x} cy={y} r={0.4} />
        ))}
      </g>

      <rect x={-55.8} y={7} width={111.6} height={3.6} fill={`url(#${id}step)`} />
      <Knobs at={grid([-53.8, -51.4, -49], [-6.4])} r={0.8} />
      {[-5.2, 11].map((top) => (
        <g key={top}>
          <Buttons at={grid([-53.8, -51.4, -49], [top + (top < 0 ? 9.6 : 9.4)])} width={1.9} height={1.6} color={cream[2]} />
          <SynthKeys left={-47} right={-30.9} top={top} bottom={top + 12} count={7} naturals={["#0c0d10", "#1d1f24", "#292c32"]} sharps={["#9d9779", "#f7f2df", "#ffffff"]} />
          <SynthKeys left={-30.6} right={52.8} top={top} bottom={top + 12.2} count={36} naturals={cream} />
        </g>
      ))}
    </SynthBody>
  );
}
