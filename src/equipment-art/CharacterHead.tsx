import type { ReactNode } from "react";
import { characters, type CharacterId } from "./characters";
import { Head } from "./PersonParts";

type HairProps = { fill: string; dark: string; strands: string };

const curls = Array.from({ length: 14 }, (_, i) => (i * 2 * Math.PI) / 14);
const sides = [-1, 1];

/** Long loose hair over both shoulders. It is drawn in front of the arms. */
function LongHair({ fill, strands }: HairProps) {
  return (
    <>
      <path
        d="M-8-9C-16-7-17.4 0-16 6C-15 11-18 14-15.6 19.6C-14.6 22-12.6 20.6-12.2 22.6C-9 20.6-7 16-7.8 9L-6 0H6L7.8 9C7 16 9 20.6 12.2 22.6C12.6 20.6 14.6 22 15.6 19.6C18 14 15 11 16 6C17.4 0 16-7 8-9C5-14.6-5-14.6-8-9Z"
        fill={fill}
      />
      <path
        d="M-9-7C-14-3-14 3-13 8C-12 13-15 16-13.4 20M-8.6-3C-11.6 2-10.4 8-10.4 12C-10.4 16-12 18-11.6 21M9-7C14-3 14 3 13 8C12 13 15 16 13.4 20M8.6-3C11.6 2 10.4 8 10.4 12C10.4 16 12 18 11.6 21"
        fill="none"
        stroke={strands}
        strokeWidth={0.7}
        strokeLinecap="round"
        opacity={0.75}
      />
    </>
  );
}

const braidPaths = [
  "M8-6C14-4 16.6 3 15.6 12",
  "M8-2C12.6 1 13.8 9 12.4 18",
  "M7.6 2C10 6 10.2 14 8.8 22",
];

/** Long braids over the shoulders, with a gold bead at each end. */
function Braids({ dark, strands }: HairProps) {
  return sides.map((side) => (
    <g key={side} transform={`scale(${side} 1)`} fill="none" strokeLinecap="round">
      {braidPaths.map((d) => {
        const [x, y] = d.split(" ").slice(-2).map(Number);
        return (
          <g key={d}>
            <path d={d} stroke={dark} strokeWidth={3.7} />
            <path d={d} stroke={strands} strokeWidth={2.2} strokeDasharray="0.9 1.5" opacity={0.85} />
            <circle cx={x} cy={y} r={1.7} fill="#f0c044" stroke="#8a6413" strokeWidth={0.35} />
          </g>
        );
      })}
    </g>
  ));
}

function BraidedTop({ fill, strands }: HairProps) {
  return (
    <>
      <path d="M-10 0C-11.4-8-5.4-13 0-13S11.4-8 10 0C8.4 3 5 4 0 4S-8.4 3-10 0Z" fill={fill} />
      <path
        d="M0-13V3M-3.6-12.4C-4.4-7-4.4-2-3.6 3M3.6-12.4C4.4-7 4.4-2 3.6 3M-7-10C-8.4-6-8.4-2-7 2M7-10C8.4-6 8.4-2 7 2"
        fill="none"
        stroke={strands}
        strokeWidth={0.6}
      />
      {/* A headband. */}
      <path d="M-10.4-0.6Q0 4.6 10.4-0.6L10.2 2.8Q0 7.8-10.2 2.8Z" fill="#f2994a" stroke="#a75a16" strokeWidth={0.4} />
      {[-10.4, 10.4].map((x) => (
        <circle key={x} cx={x} cy={5.4} r={1.9} fill="none" stroke="#f0c044" strokeWidth={0.8} />
      ))}
    </>
  );
}

/** A long ponytail over one shoulder. */
function Ponytail({ fill, strands }: HairProps) {
  return (
    <>
      <path d="M3-12C13-17 21-9 19 0C17.6 7 20 12 14.6 23.4C10 20 10.6 12 11 5C11.4-2 9-7 3-7Z" fill={fill} />
      <path
        d="M6-11.6C14-13 18-7 16.6 0C15.4 7 17.6 13 14.6 21M7-9.6C12.6-9.6 15-5 14 1C13 8 14 14 13.6 19M8-8C12-6 12.6-2 12.2 3C11.8 8 12 13 12.2 17"
        fill="none"
        stroke={strands}
        strokeWidth={0.6}
        strokeLinecap="round"
        opacity={0.75}
      />
    </>
  );
}

function SmoothTop({ fill, strands }: HairProps) {
  return (
    <>
      <path d="M-9.9 4.6C-11.6-7.4-6-13 0-13S11.6-7.4 9.9 4.6C8.6 6.4 7.6 5.4 6.6 4.6C4 2.4-1 2.6-3.6 5.4C-5.6 7-8.6 7-9.9 4.6Z" fill={fill} />
      <path
        d="M4.4-9.6C-2-9-7-5-9 3.6M4.4-9.6C-1-8-5-3-6.4 5M4.4-9.6C1-7-2-2-3.2 4M4.4-9.6C3-6 1-2 0.4 2.8M4.4-9.6C4.6-6 4-1 4 2.8M4.4-9.6C6.6-6 7-1 7 4M4.4-9.6C8-8 9.4-3 9.2 3"
        fill="none"
        stroke={strands}
        strokeWidth={0.5}
        strokeLinecap="round"
        opacity={0.8}
      />
      {/* The hair tie. */}
      <ellipse cx={5.4} cy={-10} rx={2.9} ry={2.1} fill="#f06a5d" stroke="#9c2f26" strokeWidth={0.4} transform="rotate(20 5.4 -10)" />
      {[-10.2, 10.2].map((x) => (
        <circle key={x} cx={x} cy={4.4} r={0.9} fill="#ffffff" stroke="#8b94a3" strokeWidth={0.25} />
      ))}
    </>
  );
}

function Beard({ fill, dark, strands }: HairProps) {
  return (
    <>
      <path d="M-9 2.6Q-9.4 13 0 15.2Q9.4 13 9 2.6Q6.4 10.2 2.6 10.2H-2.6Q-6.4 10.2-9 2.6Z" fill={fill} stroke={dark} strokeWidth={0.3} />
      <path d="M-5.6 10.2L-5 12.6M-2 11.2L-1.8 14M2 11.2L1.8 14M5.6 10.2L5 12.6" stroke={strands} strokeWidth={0.5} strokeLinecap="round" opacity={0.7} />
      <path d="M-10 0C-11-8-5-13 0-13S11-8 10 0C9 4 7 5.6 5 5C3 7 1 6 0 6.8C-2 6-3 7-5 5.2C-7 5.8-9 4-10 0Z" fill={fill} />
      <g fill="none" stroke={strands} strokeWidth={0.5} strokeLinecap="round" opacity={0.75}>
        <path d="M3-9C-3-10-8-6-8.6-1M3-9C-2-8-5-3-5.4 3M3-9C0-6-1 0-1.4 5M3-9C3-5 3 0 2.4 5M3-9C6-6 7 0 6 3.6M3-9C8-7 9-3 8.8 0" />
      </g>
    </>
  );
}

function Curls({ fill, dark, strands }: HairProps) {
  return (
    <>
      {curls.map((angle) => (
        <circle key={angle} cx={Math.cos(angle) * 9.6} cy={Math.sin(angle) * 8.2 - 3.4} r={3.1} fill={dark} />
      ))}
      <ellipse cy={-3.4} rx={10.6} ry={9.2} fill={fill} />
      <g fill="none" stroke={strands} strokeWidth={0.5} opacity={0.8}>
        {curls.map((angle, i) => {
          const reach = i % 2 ? 0.45 : 0.85;
          const x = Math.cos(angle) * 9.6 * reach;
          const y = Math.sin(angle) * 8.2 * reach - 3.4;
          return <path key={angle} d={`M${x - 1.4} ${y}a1.4 1.4 0 1 1 1.6 1.4`} />;
        })}
      </g>
    </>
  );
}

/** Short at the sides, and longer on top. */
function Undercut({ fill, dark, strands }: HairProps) {
  return (
    <>
      <path d="M-10 1.6C-11-8-5-12.6 0-12.6S11-8 10 1.6C8 5 5 5.6 0 5.6S-8 5-10 1.6Z" fill={dark} opacity={0.72} />
      <path
        d="M-7-3C-7.6-10-3.4-13.6 1-13.4C6-13 8-8 7.2-2.4L8 3.2L5.2 2.2L5.4 7L2.4 4.6L1.4 8.4L-1.2 5L-3.4 7.8L-4.4 3.8L-7.2 5L-6.6 0.6Z"
        fill={fill}
      />
      <g fill="none" stroke={strands} strokeWidth={0.55} strokeLinecap="round" opacity={0.8}>
        <path d="M-3-11C-5.4-7-5.6-2-5.6 3M-1-11.6C-3-7-3.4 0-3.4 5M1-11.8C0-7 0 0 1 6M3-11.4C3.4-7 3.4-1 4.6 4.6M5-10C6-7 6-3 6.8 1" />
      </g>
    </>
  );
}

const hairstyles = {
  ruby: { Behind: LongHair, Top: null },
  zola: { Behind: Braids, Top: BraidedTop },
  mei: { Behind: Ponytail, Top: SmoothTop },
  finn: { Behind: null, Top: Beard },
  malik: { Behind: null, Top: Curls },
  kenji: { Behind: null, Top: Undercut },
};

type CharacterHeadProps = {
  id: string;
  character?: CharacterId;
  /** The head of a role in plots from before there were characters. */
  children?: ReactNode;
};

export default function CharacterHead({ id, character, children }: CharacterHeadProps) {
  if (!character) return children;

  const { skin, hair } = characters[character];
  const { Behind, Top } = hairstyles[character];
  const props = { fill: `url(#${id}hair)`, dark: hair.shades[2], strands: hair.strands };

  return (
    <Head id={id} skin={skin} strands={hair.strands} behind={Behind && <Behind {...props} />}>
      {Top && <Top {...props} />}
    </Head>
  );
}
