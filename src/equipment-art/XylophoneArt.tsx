import { useId } from "react";
import { Mallets } from "./MalletKeyboard";
import { Shade } from "./Shade";

const colors = ["#d9252b", "#ec6220", "#f7e01d", "#4fc047", "#2aa9dc", "#164a9c", "#54299b"];
const count = 15;
const pitch = 4.7;

/** Xylophone with coloured bars and its mallets. The player is at the top. */
export default function XylophoneArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <Shade id={`${id}wood`} colors={["#c98a54", "#e8b98a", "#b87943"]} down />
        <Shade id={`${id}round`} colors={["#000000", "#ffffff", "#ffffff", "#000000"]} />
      </defs>
      <path d="M-35 -9L36 -18V18L-35 9Z" transform="translate(1.4 3)" fill="#0b1220" opacity={0.26} />
      {[-1, 1].map((side) => (
        <path key={side} d={`M-37 ${side * 4 - 1.6}L37 ${side * 8.6 - 1.6}V${side * 8.6 + 1.6}L-37 ${side * 4 + 1.6}Z`} fill={`url(#${id}wood)`} stroke="#7d4b22" strokeWidth={0.4} />
      ))}
      <path d="M-35.6 -4V4M35.6 -8V8" stroke="#c98a54" strokeWidth={2.4} />
      {Array.from({ length: count }, (_, i) => {
        const x = (count / 2 - i - 0.5) * pitch;
        const half = 15.5 - i * 0.56;
        return (
          <g key={i}>
            <rect x={x - 2} y={-half} width={4} height={half * 2} rx={0.8} fill={colors[i % 7]} stroke="#0b1220" strokeOpacity={0.45} strokeWidth={0.3} />
            <path d={`M${x - 2} ${half - 1.6}h4v0.8q0 0.8 -0.8 0.8h-2.4q-0.8 0 -0.8 -0.8Z`} fill="#0b1220" opacity={0.25} />
            <path d={`M${x - 0.8} ${-half + 1.4}V${half - 2.4}`} stroke="#ffffff" strokeWidth={0.7} strokeLinecap="round" opacity={0.4} />
            {[-1, 1].map((side) => <circle key={side} cx={x} cy={side * half * 0.52} r={0.6} fill="#f1f4f7" stroke="#3a414b" strokeWidth={0.25} />)}
          </g>
        );
      })}
      <Mallets x={-8} y={-19} length={32} stick="#cf9f6c" ball="#e0b182" r={2.3} />
    </g>
  );
}
