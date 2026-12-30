import { useId } from "react";
import { Shade } from "./Shade";

function Rod({ d, width }: { d: string; width: number }) {
  return (
    <g fill="none" strokeLinejoin="round">
      <path d={d} transform="translate(1 1.8)" stroke="#0b1220" strokeWidth={width} opacity={0.25} />
      <path d={d} stroke="#3a414b" strokeWidth={width} />
      <path d={d} stroke="#aeb6c1" strokeWidth={width * 0.76} />
      <path d={d} transform={`translate(${-width * 0.12} ${-width * 0.16})`} stroke="#ffffff" strokeWidth={width * 0.3} />
    </g>
  );
}

/** Triangle with its beater, larger than it is. */
export default function TriangleArt() {
  const id = useId();

  return (
    <g>
      <defs><Shade id={`${id}yellow`} colors={["#c9a81c", "#f7e05a", "#e6c92f"]} /></defs>
      <path d="M-2.4 -8.4C-3.6 -11.4 -4.6 -16.2 -2.6 -16.4C-0.6 -16.4 -1.2 -12.4 -1.2 -9.4" fill="none" stroke="#b39414" strokeWidth={1.1} />
      <path d="M-2.4 -8.4C-3.6 -11.4 -4.6 -16.2 -2.6 -16.4C-0.6 -16.4 -1.2 -12.4 -1.2 -9.4" fill="none" stroke="#f2da4c" strokeWidth={0.8} />
      <Rod d="M12.6 11.8L0.6 -7.2Q-1.2 -9.6 -3 -7L-13.8 13Q-14.6 16 -11.6 16H10.6" width={1.9} />
      <path d="M-2.4 -9C-2.2 -5 -0.4 -5 -0.8 -7" fill="none" stroke="#f2da4c" strokeWidth={0.9} />
      <Rod d="M-9.6 14.2L9.4 0.2" width={1.3} />
      <path d="M8.2 -0.6L12.6 -5Q15.2 -5.2 14.8 -2.6L9.8 1Z" fill={`url(#${id}yellow)`} stroke="#a58a12" strokeWidth={0.35} strokeLinejoin="round" />
    </g>
  );
}
