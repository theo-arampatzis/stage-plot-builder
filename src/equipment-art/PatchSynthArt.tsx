import { useId } from "react";
import { Shade } from "./Shade";
import { Knobs, SynthBody, SynthKeys, Wheels } from "./SynthParts";
import { circles, grid, type Point } from "./synthPaths";

const sockets: Point[] = [
  ...grid([6, 9.2, 12.4, 15.6, 18.8], [-9.6]),
  ...grid([6, 9.2, 12.4, 18.8, 22.6, 25], [-6.8]),
  ...grid([8, 12.4, 15, 18, 22.6, 25], [-4.8]),
  ...grid([6, 9.2, 12.4, 15, 18, 22.6, 25], [-2.8]),
  ...grid([6, 10, 14, 17.6, 22.6, 25], [-0.2]),
  [25, -11.8],
  [25, -9.4],
];

/** 37-key analog synthesizer with a standing panel full of sockets, about 58 cm wide. */
export default function PatchSynthArt() {
  const id = useId();

  return (
    <SynthBody width={58} depth={34} stand={20}>
      <Shade id={`${id}lid`} down colors={["#2c3036", "#454a52"]} />
      <Shade id={`${id}panel`} down colors={["#15171a", "#1f2226"]} />
      <path d="M-28-17H28V4L29 5V17H-29V5L-28 4Z" fill="#1b1d21" />
      <rect x={-26.8} y={-16.8} width={53.6} height={3.4} fill={`url(#${id}lid)`} />
      <rect x={-26.8} y={-13.4} width={53.6} height={17.4} fill={`url(#${id}panel)`} />
      <path d="M-27.4-16.8V4M27.4-16.8V4M-28.2 5V16.6M28.2 5V16.6" stroke="#4b515b" strokeWidth={0.8} />
      <path d="M-26.8 4.2H26.8" stroke="#000" strokeWidth={0.8} />

      <path
        d="M-22.3-12.8V-0.3M-18.4-12.8V3.4M-14.6-12.8V-4M-10.8-12.8V-4M-7-12.8V-7.4M-26.4-0.3H-18.4M-18.4-4H-7V-7.4H0.6M-14.6-4V3.4M-10.8-4V3.4M-7-4V3.4M-3.2-7.4V3.4M0.6-12.8V3.4M4.4-12.8V3.4M4.4-1.6H26"
        fill="none"
        stroke="#d9dce1"
        strokeWidth={0.22}
      />
      <path d="M-5.8-10.2H-1M-4.4-11.2V-9.2L-2.4-10.2Z" fill="none" stroke="#d9dce1" strokeWidth={0.2} />

      <Knobs at={[[-24.5, -10.2], [-20.4, -10.2], [-12.7, -10.2], [-8.9, -10.2], [-24.5, -2.6], [-20.4, -2.6]]} r={1.25} marks="#d9dce1" />
      <Knobs
        at={[[-24.5, -6.3], [-20.4, -6.3], [-16.5, -10.2], [-16.5, -6.2], [-12.7, -6.2], [-8.9, -6.2], [-24.2, 1.9], [-20.6, 1.9], ...grid([-16.5, -12.7, -8.9, -5.1], [-0.9, 1.9]), ...grid([-1.3], [-3.7, -0.9, 1.9]), ...grid([2.5], [-10, -6.7, -3.7, -0.9, 1.9])]}
        r={0.85}
        marks="#d9dce1"
      />
      <Knobs at={grid([6.3, 9.3, 12.3, 15.3, 18.3], [2.1])} r={0.85} marks="#d9dce1" />
      <Knobs at={[[21.8, -10.3]]} r={1.4} marks="#d9dce1" />

      <path d="M6-12.4H18.8M7-6.8H8.2M10.2-6.8H11.4M13.4-6.8H17.8M7-2.8H8.2M7-0.2H9M11-0.2H13M15-0.2H16.6M18.6-0.2H21.6M9.2-9V-7.4M18.8-9V-7.4" stroke="#d9dce1" strokeWidth={0.18} />
      <g fill="#15171a" stroke="#d9dce1" strokeWidth={0.2}>
        {[6, 9.2, 12.4, 15.6].map((x) => (
          <rect key={x} x={x - 1.1} y={-12.9} width={2.2} height={1.1} />
        ))}
      </g>
      <path d={circles(sockets, 0.72)} fill="#d8d3c4" stroke="#6b675c" strokeWidth={0.12} />
      <path d={circles(sockets, 0.36)} fill="#07080a" />

      <Wheels xs={[-25.6]} top={7} bottom={12} />
      <circle cx={-25.6} cy={14.4} r={0.6} fill="#d8d3c4" />
      <SynthKeys left={-23.4} right={26.8} top={5.4} bottom={15.8} count={22} />
    </SynthBody>
  );
}
