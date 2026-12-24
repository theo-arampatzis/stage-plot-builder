import { useId } from "react";
import { Arm, Body, Head, PersonDefs, Shoe, Sleeves, type Shirt, type Skin } from "./PersonParts";

const skin: Skin = { light: "#9a6444", face: "#90593a", mid: "#824e32", dark: "#653a23", line: "#472716" };
const shirt: Shirt = { light: "#f0c65c", mid: "#d39d2c", dark: "#8d6312", sleeve: "#dcaa3c", seam: "#7a540c" };
const curls = Array.from({ length: 14 }, (_, i) => (i * 2 * Math.PI) / 14);

/** Seated drummer from above, without a stool: both drum kits already include one. */
export default function DrummerArt() {
  const id = useId();

  return (
    <g>
      <PersonDefs id={id} skin={skin} shirt={shirt} hair={["#4d3b33", "#2a1d18", "#140d0a"]} />
      <Body
        id={id}
        shirt={shirt}
        legs={[-1, 1].map((side) => (
          <g key={side} transform={`translate(${side * 8} 25) rotate(${side * -5})`}>
            <g transform="translate(0 2)">
              <Shoe />
            </g>
            <path d="M-5.6-16H5.6L5 0Q0 4.6-5 0Z" fill="#3b4d6b" stroke="#25324a" strokeWidth={0.5} />
            <path d="M-3.4-1Q0 1.6 3.4-1" fill="none" stroke="#25324a" strokeWidth={0.5} />
          </g>
        ))}
      />

      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <Arm d="M24 1C33 7 32 17 22 23" skin={skin} />
          <g transform="translate(20.6 24) rotate(-22)">
            <path d="M0-7V27" transform="translate(1.4 1.6)" stroke="#0b1220" strokeWidth={1.8} strokeLinecap="round" opacity={0.25} />
            <path d="M0-7V25" stroke="#8a5a24" strokeWidth={2.3} strokeLinecap="round" />
            <path d="M0-7V25" stroke="#edc88c" strokeWidth={1.5} strokeLinecap="round" />
            <ellipse cy={26.6} rx={1.4} ry={2.2} fill="#f6dcae" stroke="#8a5a24" strokeWidth={0.4} />
            <g fill={skin.face} stroke={skin.line} strokeWidth={0.35}>
              {[-4.4, -2.1, 0.2, 2.5].map((y) => (
                <rect key={y} x={-3.7} y={y} width={7.4} height={2.3} rx={1.1} />
              ))}
            </g>
          </g>
        </g>
      ))}

      <Sleeves shirt={shirt} />
      <Head id={id} skin={skin} strands="">
        {curls.map((angle) => (
          <circle key={angle} cx={Math.cos(angle) * 9.6} cy={Math.sin(angle) * 8.2 - 3.4} r={3.1} fill="#1d1410" />
        ))}
        <ellipse cy={-3.4} rx={10.6} ry={9.2} fill={`url(#${id}hair)`} />
        <g fill="none" stroke="#6d564b" strokeWidth={0.5} opacity={0.8}>
          {curls.map((angle, i) => {
            const reach = i % 2 ? 0.45 : 0.85;
            const x = Math.cos(angle) * 9.6 * reach;
            const y = Math.sin(angle) * 8.2 * reach - 3.4;
            return <path key={angle} d={`M${x - 1.4} ${y}a1.4 1.4 0 1 1 1.6 1.4`} />;
          })}
        </g>
      </Head>
    </g>
  );
}
