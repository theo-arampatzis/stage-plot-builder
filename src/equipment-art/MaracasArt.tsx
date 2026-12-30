import { useId } from "react";
import { Shade } from "./Shade";

const head = "M0 -18.6C4.2 -18.6 6.4 -15 6.4 -11.4C6.4 -7.4 3.8 -4.4 2.2 -1.6H-2.2C-3.8 -4.4 -6.4 -7.4 -6.4 -11.4C-6.4 -15 -4.2 -18.6 0 -18.6Z";
const handle = "M-2.1 -1.8H2.1C1.6 2 2.8 6 2.8 9.4C2.8 12.6 2 14.6 1.7 17H-1.7C-2 14.6 -2.8 12.6 -2.8 9.4C-2.8 6 -1.6 2 -2.1 -1.8Z";

function Maraca({ id, turn }: { id: string; turn: number }) {
  return (
    <g transform={`rotate(${turn} 0 6)`}>
      <path d={head + handle} transform={`rotate(${-turn}) translate(1.2 2) rotate(${turn})`} fill="#0b1220" opacity={0.26} />
      <path d={handle} fill={`url(#${id}wood)`} stroke="#a57c46" strokeWidth={0.35} />
      <path d={head} fill="#f0dcb8" />
      <g clipPath={`url(#${id}head)`}>
        <path d={`M-8 -20H8V-13.4L-8 ${turn > 0 ? -11 : -15}Z`} fill="#c4202c" />
        <path d={`M-8 ${turn > 0 ? -5.4 : -9}L8 ${turn > 0 ? -9 : -5.4}V0H-8Z`} fill="#17635f" />
        <g fill="none" stroke="#17120f" strokeLinecap="round" strokeWidth={0.45}>
          <path d="M-3.6 -5L0.4 -12.4M0.4 -12.4Q-2 -14.6 -4 -12.4M0.4 -12.4Q3 -14.8 4.4 -12M0.4 -12.4Q-2.4 -12.6 -3 -9.8M0.4 -12.4Q3 -12 3 -9.4M0.4 -12.4Q1.2 -15.4 3 -15.6M-2 -7Q0 -9 1.6 -6.6M1.4 -5.6Q3.4 -7.6 4 -5.2M-5 -10L-4 -8" />
        </g>
        <path d="M-8 -20H8V0H-8Z" fill={`url(#${id}round)`} opacity={0.22} />
        <ellipse cx={-2.6} cy={-14.6} rx={1.1} ry={2} fill="#ffffff" opacity={0.6} transform="rotate(20 -2.6 -14.6)" />
      </g>
      <path d={head} fill="none" stroke="#3a1a16" strokeOpacity={0.6} strokeWidth={0.35} />
    </g>
  );
}

/** Pair of maracas, larger than they are. */
export default function MaracasArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <Shade id={`${id}wood`} colors={["#c99e60", "#f6dfb4", "#e6c48e", "#c08f52"]} />
        <Shade id={`${id}round`} colors={["#000000", "#ffffff", "#000000"]} />
        <clipPath id={`${id}head`}><path d={head} /></clipPath>
      </defs>
      <Maraca id={id} turn={42} />
      <Maraca id={id} turn={-42} />
    </g>
  );
}
