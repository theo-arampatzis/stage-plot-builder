import { useId } from "react";
import { Shade } from "./Shade";

const pot = "M-3.8 -23.6H3.8Q4.4 -22.6 3.4 -21.8C3 -16 3.6 -13.4 7 -11.6C12.4 -8.8 15.6 -2.8 15.6 3.4C15.6 11 12 16.4 7.6 19.6H-7.6C-12 16.4 -15.6 11 -15.6 3.4C-15.6 -2.8 -12.4 -8.8 -7 -11.6C-3.6 -13.4 -3 -16 -3.4 -21.8Q-4.4 -22.6 -3.8 -23.6Z";

/** Udu on a rope ring, seen from the front. */
export default function UduArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}clay`} cx="44%" cy="58%" r="62%">
          <stop offset="0" stopColor="#e39a6c" />
          <stop offset="0.4" stopColor="#b9602f" />
          <stop offset="1" stopColor="#5e2611" />
        </radialGradient>
        <Shade id={`${id}neck`} colors={["#1f0d07", "#5f3320", "#2b140b"]} />
        <clipPath id={`${id}pot`}><path d={pot} /></clipPath>
      </defs>
      <ellipse cx={2} cy={21.6} rx={13.6} ry={4.4} fill="#0b1220" opacity={0.3} />
      <path d={pot} transform="translate(1.8 2)" fill="#0b1220" opacity={0.2} />
      <rect x={-11.6} y={16.6} width={23.2} height={6.4} rx={3.2} fill="#a08a66" stroke="#5a4a30" strokeWidth={0.4} />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M${-10.4 + i * 1.74} 22.6Q${-11 + i * 1.74} 19.4 ${-9 + i * 1.74} 17`} fill="none" stroke="#6b5838" strokeWidth={0.5} />
      ))}
      <path d={pot} fill={`url(#${id}clay)`} />
      <g clipPath={`url(#${id}pot)`}>
        <path d="M-16 -24H16V-8.4Q0 -7 -16 -8.4Z" fill={`url(#${id}neck)`} />
        <path d="M-16 6.4Q0 8.6 16 6.4V9.6Q0 11.8 -16 9.6Z" fill="#6b3a18" stroke="#2f160a" strokeWidth={0.4} />
        <path d="M-9 -4Q-12 0 -12 5" fill="none" stroke="#ffd9bd" strokeWidth={1.4} strokeLinecap="round" opacity={0.5} />
      </g>
      <path d={pot} fill="none" stroke="#2f160a" strokeWidth={0.45} />
      <ellipse cy={-23.4} rx={3.6} ry={0.9} fill="#140805" />
      <circle cx={5} cy={0.6} r={2.9} fill="#0d0503" stroke="#7a3a1b" strokeWidth={0.5} />
    </g>
  );
}
