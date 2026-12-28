import type { ReactNode } from "react";
import type { Look } from "./characters";

// Shared by everyone in the People category. Each person is seen from above and faces the bottom.

export type Skin = { light: string; face: string; mid: string; dark: string; line: string };
export type Shirt = { light: string; mid: string; dark: string; sleeve: string; seam: string };
type LookProps = { id: string; look: Look };

export function PersonDefs({ id, look: { skin, shirt, hair: { shades: hair } } }: LookProps) {
  return (
    <defs>
      <radialGradient id={`${id}shirt`} cx="45%" cy="30%" r="75%">
        <stop offset="0" stopColor={shirt.light} />
        <stop offset="0.6" stopColor={shirt.mid} />
        <stop offset="1" stopColor={shirt.dark} />
      </radialGradient>
      <linearGradient id={`${id}skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={skin.light} />
        <stop offset="1" stopColor={skin.mid} />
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

function StandingLegs({ isSlim }: Pick<Look, "isSlim">) {
  return [-1, 1].map((side) => (
    <g key={side} transform={isSlim ? `translate(${side * 7} 24.6) rotate(${side * -5}) scale(0.82 0.92)` : `translate(${side * 10} 25) rotate(${side * -8})`}>
      <path d="M-5-14H5V0H-5Z" fill="#27303f" />
      <Shoe />
    </g>
  ));
}

const slimBody = "M-21.4 1C-22-6-14.5-10.8-7-11.2H7C14.5-10.8 22-6 21.4 1C20.4 7 12.4 12.4 0 12.4S-20.4 7-21.4 1Z";

export function Body({ id, look, legs }: LookProps & { legs?: ReactNode }) {
  const { shirt, skin, isSlim, isSleeveless } = look;
  const feet = legs ?? <StandingLegs isSlim={isSlim} />;

  if (!isSlim) {
    return (
      <>
        <ellipse cx={2} cy={5} rx={30} ry={20} fill="#0b1220" opacity={0.2} />
        {feet}
        <path
          d="M-27 0C-28-9-17-13-8-13H8C17-13 28-9 27 0C26 9 14 14 0 14S-26 9-27 0Z"
          fill={`url(#${id}shirt)`}
        />
        <path d="M-19-9Q-15-2-17 7M19-9Q15-2 17 7" fill="none" stroke={shirt.seam} strokeWidth={0.8} opacity={0.6} />
      </>
    );
  }

  return (
    <>
      <ellipse cx={2} cy={5} rx={24} ry={18} fill="#0b1220" opacity={0.2} />
      {feet}
      <path d={slimBody} fill={isSleeveless ? skin.mid : `url(#${id}shirt)`} stroke={isSleeveless ? skin.line : "none"} strokeWidth={0.4} />
      {isSleeveless && (
        <path
          d="M-14.6-9.4C-12.6-5-13-1-17.6 3.4C-16 9-9 12.4 0 12.4S16 9 17.6 3.4C13-1 12.6-5 14.6-9.4L10.6-10.8Q0 2-10.6-10.8Z"
          fill={`url(#${id}shirt)`}
          stroke={shirt.seam}
          strokeWidth={0.4}
        />
      )}
    </>
  );
}

export function Sleeves({ id, look }: LookProps) {
  const { shirt, isSlim, isSleeveless } = look;
  if (isSleeveless) {
    // Bare shoulders, over the start of the arms.
    return [-1, 1].map((side) => (
      <path key={side} transform={`scale(${side} 1)`} d="M22 2.4C22.4-4 18.4-8 15-8.4C13.4-4 14.4 1 17 4Z" fill={`url(#${id}skin)`} />
    ));
  }
  if (isSlim) {
    return (
      <g fill={shirt.sleeve} stroke={shirt.dark} strokeWidth={0.5}>
        <path d="M-22.8 3.4C-23.4-4-18.6-8.8-14.6-8.4C-12.8-4-14 2-16.6 6C-19.6 6.6-22 5.6-22.8 3.4Z" />
        <path d="M22.8 3.4C23.4-4 18.6-8.8 14.6-8.4C12.8-4 14 2 16.6 6C19.6 6.6 22 5.6 22.8 3.4Z" />
      </g>
    );
  }
  return (
    <g fill={shirt.sleeve} stroke={shirt.dark} strokeWidth={0.5}>
      <path d="M-28 1C-28-7-21-10-17-8C-15-3-17 5-21 8C-25 8-28 5-28 1Z" />
      <path d="M28 1C28-7 21-10 17-8C15-3 17 5 21 8C25 8 28 5 28 1Z" />
    </g>
  );
}

/** An arm from the shoulder to the hand. The narrower shoulders need a path of their own. */
export function Arm({ look: { skin, isSlim }, d, slimD }: { look: Look; d: string; slimD: string }) {
  const path = isSlim ? slimD : d;
  const width = isSlim ? 5.2 : 6.8;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} stroke={skin.line} strokeWidth={width + 1} />
      <path d={path} stroke={skin.mid} strokeWidth={width} />
    </g>
  );
}

export function GuitarStrap({ look: { isSlim } }: Pick<LookProps, "look">) {
  const path = isSlim ? "M11.6-10.4C7-3-2 7-12 13" : "M14-12.4C8-3-2 8-12 13";

  return (
    <>
      <path d={path} fill="none" stroke="#14161a" strokeWidth={4} />
      <path d={path} fill="none" stroke="#4b515b" strokeWidth={0.4} strokeDasharray="1.2 1" />
    </>
  );
}

/** One hand over the strings and one on the neck, for the guitarist and the bassist. */
export function GuitarArms({ id, look: { skin, isSlim } }: LookProps) {
  const playing = isSlim ? "M-19 1C-25.6 8-25.4 16.4-18.6 18.4L-11 18.2" : "M-24 1C-30 9-28 17-20 19L-11 18";
  const holding = isSlim ? "M19 1C27 4 31.4 8 30 13" : "M24 1C31 5 33 9 30 13";
  const width = isSlim ? 5.4 : 7;

  return (
    <>
      <path d={playing} fill="none" stroke={skin.line} strokeWidth={width + 1} strokeLinecap="round" strokeLinejoin="round" />
      <path d={playing} fill="none" stroke={`url(#${id}skin)`} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
      <path
        transform={isSlim ? "translate(-3 3.4) scale(0.82)" : undefined}
        d="M-15 14.6C-11 13.4-6 13.6-3.6 15.4C-1.6 16.8-1.8 18.4-3.4 18.6C-2.6 19.8-3.4 21-4.8 20.9C-4.8 22.2-6.4 22.8-7.6 22.2C-9.6 23-12.6 22.4-15 21.4Z"
        fill={skin.mid}
      />
      <path
        transform={isSlim ? "translate(-3 3.4) scale(0.82)" : undefined}
        d="M-12 14C-8 13.5-5 14.2-3.6 15.4C-1.6 16.8-1.8 18.4-3.4 18.6C-2.6 19.8-3.4 21-4.8 20.9C-4.8 22.2-6.4 22.8-7.6 22.2C-9 22.7-10.6 22.6-12 22.2M-3.4 18.6Q-5.6 18.7-7.4 17.7M-4.8 20.9Q-6.8 20.8-8.4 19.7"
        fill="none"
        stroke={skin.line}
        strokeWidth={0.45}
        strokeLinecap="round"
      />
      <path d={holding} fill="none" stroke={skin.line} strokeWidth={width + 0.6} strokeLinecap="round" />
      <path d={holding} fill="none" stroke={skin.mid} strokeWidth={width - 0.4} strokeLinecap="round" />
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
      <path d="M-8.4-4L-8 3Q-7 11 0 12Q7 11 8 3L8.4-4Z" fill={skin.face} />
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
