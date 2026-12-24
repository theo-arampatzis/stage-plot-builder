import type { ReactNode } from "react";

// Shared by everyone in the People category. Each person is seen from above and faces the bottom.

export type Skin = { light: string; face: string; mid: string; dark: string; line: string };
export type Shirt = { light: string; mid: string; dark: string; sleeve: string; seam: string };
type Shades = [light: string, mid: string, dark: string];

export function PersonDefs({ id, skin, shirt, hair }: { id: string; skin: Skin; shirt: Shirt; hair: Shades }) {
  return (
    <defs>
      <radialGradient id={`${id}shirt`} cx="45%" cy="30%" r="75%">
        <stop offset="0" stopColor={shirt.light} />
        <stop offset="0.6" stopColor={shirt.mid} />
        <stop offset="1" stopColor={shirt.dark} />
      </radialGradient>
      <linearGradient id={`${id}skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={skin.light} />
        <stop offset="1" stopColor={skin.dark} />
      </linearGradient>
      <radialGradient id={`${id}hair`} cx="42%" cy="35%" r="70%">
        <stop offset="0" stopColor={hair[0]} />
        <stop offset="0.6" stopColor={hair[1]} />
        <stop offset="1" stopColor={hair[2]} />
      </radialGradient>
    </defs>
  );
}

export function Shoe() {
  return (
    <>
      <path d="M-4.8-3Q-5.6 11 0 11T4.8-3Z" fill="#1c1f24" />
      <path d="M-4.4 5Q-3 10.4 0 10.4T4.4 5Q0 7.6-4.4 5Z" fill="#f3f4f6" />
      <path d="M-2-1H2M-2 1.4H2" stroke="#f3f4f6" strokeWidth={0.7} />
    </>
  );
}

function StandingLegs() {
  return [-1, 1].map((side) => (
    <g key={side} transform={`translate(${side * 10} 25) rotate(${side * -8})`}>
      <path d="M-5-14H5V0H-5Z" fill="#27303f" />
      <Shoe />
    </g>
  ));
}

export function Body({ id, shirt, legs = <StandingLegs /> }: { id: string; shirt: Shirt; legs?: ReactNode }) {
  return (
    <>
      <ellipse cx={2} cy={5} rx={30} ry={20} fill="#0b1220" opacity={0.2} />
      {legs}
      <path
        d="M-27 0C-28-9-17-13-8-13H8C17-13 28-9 27 0C26 9 14 14 0 14S-26 9-27 0Z"
        fill={`url(#${id}shirt)`}
      />
      <path d="M-19-9Q-15-2-17 7M19-9Q15-2 17 7" fill="none" stroke={shirt.seam} strokeWidth={0.8} opacity={0.6} />
    </>
  );
}

export function Sleeves({ shirt }: { shirt: Shirt }) {
  return (
    <g fill={shirt.sleeve} stroke={shirt.dark} strokeWidth={0.5}>
      <path d="M-28 1C-28-7-21-10-17-8C-15-3-17 5-21 8C-25 8-28 5-28 1Z" />
      <path d="M28 1C28-7 21-10 17-8C15-3 17 5 21 8C25 8 28 5 28 1Z" />
    </g>
  );
}

export function Arm({ d, skin }: { d: string; skin: Skin }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={skin.line} strokeWidth={7.8} />
      <path d={d} stroke={skin.mid} strokeWidth={6.8} />
    </g>
  );
}

export function GuitarStrap() {
  return (
    <>
      <path d="M14-12.4C8-3-2 8-12 13" fill="none" stroke="#14161a" strokeWidth={4} />
      <path d="M14-12.4C8-3-2 8-12 13" fill="none" stroke="#4b515b" strokeWidth={0.4} strokeDasharray="1.2 1" />
    </>
  );
}

/** One hand over the strings and one on the neck, for the guitarist and the bassist. */
export function GuitarArms({ id, skin }: { id: string; skin: Skin }) {
  return (
    <>
      <path d="M-24 1C-30 9-28 17-20 19L-11 18" fill="none" stroke={skin.line} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-24 1C-30 9-28 17-20 19L-11 18" fill="none" stroke={`url(#${id}skin)`} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M-15 14.6C-11 13.4-6 13.6-3.6 15.4C-1.6 16.8-1.8 18.4-3.4 18.6C-2.6 19.8-3.4 21-4.8 20.9C-4.8 22.2-6.4 22.8-7.6 22.2C-9.6 23-12.6 22.4-15 21.4Z"
        fill={skin.mid}
      />
      <path
        d="M-12 14C-8 13.5-5 14.2-3.6 15.4C-1.6 16.8-1.8 18.4-3.4 18.6C-2.6 19.8-3.4 21-4.8 20.9C-4.8 22.2-6.4 22.8-7.6 22.2C-9 22.7-10.6 22.6-12 22.2M-3.4 18.6Q-5.6 18.7-7.4 17.7M-4.8 20.9Q-6.8 20.8-8.4 19.7"
        fill="none"
        stroke={skin.line}
        strokeWidth={0.45}
        strokeLinecap="round"
      />
      <path d="M24 1C31 5 33 9 30 13" fill="none" stroke={skin.line} strokeWidth={7.6} strokeLinecap="round" />
      <path d="M24 1C31 5 33 9 30 13" fill="none" stroke={skin.mid} strokeWidth={6.6} strokeLinecap="round" />
      {[26.4, 28.7, 31, 33.2].map((x, index) => (
        <rect key={x} x={x} y={10.6 - index * 0.3} width={2} height={5.4} rx={1} fill={skin.face} stroke={skin.line} strokeWidth={0.3} />
      ))}
    </>
  );
}

type HeadProps = {
  id: string;
  skin: Skin;
  strands: string;
  /** Hair that falls behind the head and over the shoulders. */
  behind?: ReactNode;
  /** A hat, or hair that replaces the usual short cut. */
  children?: ReactNode;
};

export function Head({ id, skin, strands, behind, children }: HeadProps) {
  return (
    <>
      <ellipse cx={1} cy={1.5} rx={11} ry={12} fill="#0b1220" opacity={0.3} />
      {behind}
      <ellipse cx={-9.6} cy={1} rx={1.8} ry={2.8} fill={skin.mid} />
      <ellipse cx={9.6} cy={1} rx={1.8} ry={2.8} fill={skin.mid} />
      <path d="M-8 3Q-7 11 0 12Q7 11 8 3Z" fill={skin.face} />
      <path d="M-1.6 10.6Q0 14.6 1.6 10.6Z" fill={skin.mid} />
      {children ?? (
        <>
          <path
            d="M-10 1C-11-8-5-13 0-13S11-8 10 1C9 5 7 7 5 6.4C3 9 1 7.6 0 8.6C-2 7.4-3 9-5 6.6C-7 7.4-9 5-10 1Z"
            fill={`url(#${id}hair)`}
          />
          <g fill="none" stroke={strands} strokeWidth={0.5} strokeLinecap="round" opacity={0.75}>
            <path d="M0-5C-4-8-7-5-8 0M0-5C-3-5-5-1-5 4M0-5C-1-2-1 2-1 6M0-5C4-8 7-5 8 0M0-5C3-4 5 0 4.6 4M0-5C1.6-2 2 2 1.8 5M0-5C-2-9-4-9-6-8M0-5C2-9 4-9 6-8" />
          </g>
        </>
      )}
    </>
  );
}
