import { useId } from "react";
import { Shade } from "./Shade";
import { Buttons, Knobs, SynthBody, SynthKeys, Wheels, Wood } from "./SynthParts";
import { grid, spread } from "./synthPaths";

const groups = [[-46.2, -17.8, 17.2, 4.8], [-46.2, -12.5, 17.2, 4.8], [-46.2, -7.2, 17.2, 4.8], [-27.2, -17.8, 17.8, 4.8], [-8, -17.8, 13.6, 4.8], [-27.2, -12.5, 27.4, 4.8], [7.4, -17.8, 19.2, 10.1], [28.4, -12.5, 18, 4.8], [-17.6, -7.2, 44.2, 4.8]];

/** 61-key analog synthesizer in a walnut case, about 97 cm wide. */
export default function WoodenSynthArt() {
  const id = useId();

  return (
    <SynthBody width={97} depth={41} stand={34}>
      <Shade id={`${id}wood`} down colors={["#6b432e", "#80553d", "#6a422d"]} />
      <Shade id={`${id}panel`} down colors={["#1f2125", "#2b2d32"]} />
      <rect x={-48.5} y={-20.5} width={97} height={41} rx={0.4} fill={`url(#${id}wood)`} stroke="#2c1509" strokeWidth={0.25} />
      <rect x={-47.2} y={-19.2} width={94.4} height={17.6} fill={`url(#${id}panel)`} />
      <Wood x={-47.2} y={-1.4} width={94.4} height={6.2} id={`${id}wood`} />
      <g fill="none" stroke="#e8eaed" strokeWidth={0.24}>
        {groups.map(([x, y, width, height]) => (
          <rect key={`${x},${y}`} x={x} y={y} width={width} height={height} rx={0.8} />
        ))}
        <path d="M-28.1-17.6V-2.6" />
      </g>

      <Knobs at={[...grid([-44, -39.4], [-15.4, -10.1]), [-44, -4.8], [-25, -15.4], [-14.6, -15.4], [-25, -10.1], [-21, -10.1], [-7.6, -10.1], [-25, -4.8], ...grid([-5.6, -1.2, 3.2], [-15.4]), [3.7, -10.1], ...grid([12.4, 17, 21.6], [-15.4]), ...grid([10, 14.8, 19.4, 24], [-10.1]), ...grid([31, 35.4, 39.8, 44.2], [-10.1])]} r={1.15} marks="#c3c8d0" />
      <Knobs at={[[31, -15.4], [37.6, -4.8]]} r={1.15} body="#d5d8dd" cap="#f4f5f7" line="#07080a" marks="#c3c8d0" />
      <Buttons at={[...grid([-35.4, -32.9, -30.4], [-15.2, -9.9]), ...grid([-37.6, -35.2, -32.8, -30.4], [-4.6]), [-21.4, -15.2], [-18.8, -15.2], [-11, -15.2], ...grid([-16.8, -14.2, -11.6, -3.8, -1.2], [-9.9]), [-20.9, -4.6], [-16.4, -4.6], [35.2, -15.2], [39.7, -15.2], [44.2, -15.2], [8.8, -15.2], [25.2, -15.2], [30.6, -4.6], [25.2, -4.6]]} width={1.3} height={1.8} color="#121316" light="#ff5a5a" />
      <Buttons at={[[-12.8, -4.6]]} width={1.4} height={1.8} color="#d63030" light="#ffb3b3" />
      <Buttons at={[...grid([-9, -6.5, -4], [-4.6]), ...grid(spread(4, 21.6, 8), [-4.6]), [44.2, -4.6]]} width={1.3} height={1.8} color="#8a90a0" light="#ffdede" />
      <rect x={-2} y={-5.6} width={4} height={2} fill="#2a0609" />
      <path d="M-1.2-5.2v1.2M0-5.2v1.2M1.2-5.2v1.2" stroke="#ff3f3f" strokeWidth={0.34} />

      <rect x={-47} y={5} width={7.2} height={14.4} fill="#1f2125" />
      <Wheels xs={[-45, -41.8]} top={8.8} bottom={14.8} />
      <SynthKeys left={-39.4} right={47} top={5.2} bottom={19} count={36} />
    </SynthBody>
  );
}
