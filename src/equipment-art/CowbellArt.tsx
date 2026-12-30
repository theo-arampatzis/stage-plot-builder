import { useId } from "react";
import { Shade } from "./Shade";

/** Hammered cowbell with its clamp, larger than it is. */
export default function CowbellArt() {
  const id = useId();
  const top = "M-15 0.4L5 -9.4Q6.4 -9.8 7.6 -9.2L13.2 -6.2L0.6 8Z";
  const side = "M13.2 -6.2Q14.4 -5.4 14 -4L1.4 14.2Q0.6 14.6 0.4 13.6L0.6 8Z";

  return (
    <g>
      <defs>
        <Shade id={`${id}top`} colors={["#7d4a3a", "#d39a86", "#b97a66", "#8a5241"]} />
        <Shade id={`${id}side`} colors={["#7a4636", "#4a241a", "#a5654f"]} />
        <clipPath id={`${id}clip`}><path d={top} /></clipPath>
      </defs>
      <path d="M-15 2L6 -9L15 -4L2 15L-14 8Z" transform="translate(1.6 2.4)" fill="#0b1220" opacity={0.28} />
      <path d="M11 -11.4L15.4 -9.6" stroke="#22252a" strokeWidth={1.8} strokeLinecap="round" />
      <ellipse cx={11.2} cy={-11.6} rx={1.7} ry={0.9} fill="#3a3f47" />
      <ellipse cx={15.6} cy={-9.6} rx={1.7} ry={0.9} transform="rotate(20 15.6 -9.6)" fill="#3a3f47" />
      <path d="M7.4 -8L9.4 -11.4L13.4 -10L12.6 -5.8Z" fill="#c9907b" stroke="#4a241a" strokeWidth={0.4} />
      <ellipse cx={10.6} cy={-9.7} rx={1.1} ry={0.7} fill="#23262b" stroke="#6b3a2b" strokeWidth={0.3} />
      <path d={side} fill={`url(#${id}side)`} stroke="#33160f" strokeWidth={0.4} />
      <path d={top} fill={`url(#${id}top)`} stroke="#4a241a" strokeWidth={0.4} />
      <g clipPath={`url(#${id}clip)`}>
        {Array.from({ length: 11 }, (_, row) =>
          Array.from({ length: 13 }, (_, i) => (
            <ellipse
              key={`${row} ${i}`}
              transform={`translate(${-14 + i * 1.6 + row * 1.35 + (i % 2) * 0.2} ${0.4 - i * 0.8 + row * 0.72}) rotate(-26)`}
              rx={0.62}
              ry={0.42}
              fill={(row + i) % 2 ? "#eebfae" : "#6b3a2b"}
              opacity={0.42}
            />
          )),
        )}
      </g>
      <path d="M-15 0.4Q-15.6 0.6 -15.4 1.6L-13.4 6.4Q-13 7.4 -12 7.8L-1 13.6Q0.2 14.2 0.4 13L0.8 9.4Q0.8 8.2 -0.4 7.6L-13 0.6Q-14.2 0 -15 0.4Z" fill="#0a0808" stroke="#c98f7b" strokeWidth={0.6} />
    </g>
  );
}
