import { useId } from "react";
import { Shade } from "./Shade";

/** Gong in a wooden stand with its mallet, seen from the front. */
export default function GongArt() {
  const id = useId();
  const glow = "M0 0L-15 -31A34.4 34.4 0 0 1 15 -31Z";

  return (
    <g>
      <defs>
        <radialGradient id={`${id}brass`}>
          <stop offset="0" stopColor="#f3dc8c" />
          <stop offset="0.5" stopColor="#e2bd62" />
          <stop offset="0.86" stopColor="#c79c42" />
          <stop offset="1" stopColor="#94702a" />
        </radialGradient>
        <Shade id={`${id}wood`} colors={["#c08f61", "#e6bf93", "#d3a274", "#b98757"]} />
        <Shade id={`${id}beam`} colors={["#e6bf93", "#c9966a", "#ab7a4d"]} down />
      </defs>
      <path d="M-52 44H55V50H-52Z" fill="#0b1220" opacity={0.25} />
      <rect x={-52} y={-46} width={104} height={5.6} rx={0.8} fill={`url(#${id}beam)`} stroke="#7d552f" strokeWidth={0.5} />
      {[-1, 1].map((side) => (
        <g key={side}>
          <path d={`M${side * 49} -48H${side * 41}V42H${side * 49}V32L${side * 46.8} 27V-31L${side * 49} -36Z`} fill={`url(#${id}wood)`} stroke="#7d552f" strokeWidth={0.5} />
          <path d={`M${side * 49} -40L${side * 41} -45`} stroke="#9a6d41" strokeWidth={0.7} />
          <path d={`M${side * 39} 40H${side * 49}L${side * 53} 47V52H${side * 43}L${side * 39} 45Z`} fill="#d3a274" stroke="#7d552f" strokeWidth={0.5} />
          <path d={`M${side * 43} 47H${side * 53}V52H${side * 43}Z`} fill="#b98757" stroke="#7d552f" strokeWidth={0.4} />
        </g>
      ))}
      <circle cx={2} cy={7} r={35} fill="#0b1220" opacity={0.2} />
      <circle cy={5} r={35} fill={`url(#${id}brass)`} stroke="#6f5219" strokeWidth={0.6} />
      <g transform="translate(0 5)">
        {[34, 33, 32, 31, 28.5, 25.5, 22, 18, 14, 10.5].map((r, i) => (
          <circle key={r} r={r} fill="none" stroke={i % 2 ? "#fbecb4" : "#8f6a24"} strokeWidth={0.35} opacity={0.6} />
        ))}
        <path d={glow} fill="#7a571c" opacity={0.2} />
        <path d={glow} transform="rotate(180)" fill="#6b4a16" opacity={0.26} />
        <path d={glow} transform="rotate(84)" fill="#fff6cf" opacity={0.24} />
        <path d={glow} transform="rotate(-96)" fill="#fff6cf" opacity={0.24} />
        {/* Narrower ones on top, for a softer edge. */}
        {[0, 84, 180, 264].map((turn) => (
          <path key={turn} d={glow} transform={`rotate(${turn}) scale(0.5 1)`} fill={turn % 180 ? "#fff6cf" : "#6b4a16"} opacity={0.2} />
        ))}
        {Array.from({ length: 90 }, (_, i) => (
          <ellipse key={i} transform={`rotate(${i * 137.5}) translate(${9 + Math.sqrt(i / 90) * 23} 0)`} rx={1.1} ry={0.35} fill={i % 2 ? "#fff3c4" : "#7a571c"} opacity={0.4} />
        ))}
        <circle r={7.2} fill="#efd27e" stroke="#a87c2c" strokeWidth={0.5} />
      </g>
      <path d="M-14 -40.4V-35.4H14V-40.4M-14 -35.4L-15 -22M14 -35.4L15 -22" fill="none" stroke="#17191d" strokeWidth={0.9} />
      <circle cx={-15} cy={-22} r={1} fill="#17191d" />
      <circle cx={15} cy={-22} r={1} fill="#17191d" />
      <g transform="translate(0 47) rotate(-6)">
        <rect x={-14} y={-1.2} width={32} height={2.6} rx={1.2} fill="#c08a4e" stroke="#7d552f" strokeWidth={0.4} />
        <rect x={-19} y={-1.7} width={3.4} height={3.6} rx={1} fill="#c08a4e" stroke="#7d552f" strokeWidth={0.4} />
        <rect x={-16.6} y={-3.4} width={5} height={7} rx={1.4} fill="#eef0f1" stroke="#9aa3b0" strokeWidth={0.4} />
      </g>
    </g>
  );
}
