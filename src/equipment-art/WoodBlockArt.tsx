import { useId } from "react";
import { Shade } from "./Shade";

/** Wood block with its beater, larger than it is. */
export default function WoodBlockArt() {
  const id = useId();
  const top = "M-16 -0.4Q-16 -2 -13.4 -2.6L4.6 -7Q8.8 -7.4 9.8 -4Q10 -2.6 8.2 -2.2L-9.8 3.2Q-13 3.6 -14.8 2Q-16 1 -16 -0.4Z";

  return (
    <g transform="translate(1 0)">
      <defs>
        <Shade id={`${id}top`} colors={["#8d5a34", "#c08f5e", "#a06c42", "#d1a271"]} down />
        <Shade id={`${id}side`} colors={["#c9a469", "#efd9a6", "#e3c78d", "#c39c60"]} />
        <clipPath id={`${id}clip`}><path d={top} /></clipPath>
      </defs>
      <path d="M-16 0V6L-10 9.6L10 4V-4Z" transform="translate(1.6 2.2)" fill="#0b1220" opacity={0.28} />
      <path d="M-16 -0.2V5Q-14.4 8.8 -10 9.2L6.8 4.4Q9.8 3.4 9.8 2V-3.6L-10 3Z" fill={`url(#${id}side)`} stroke="#8a6532" strokeWidth={0.4} />
      <path d="M-10 4.6L9 -1M-10 6L9 0.4M-9 7.4L8 2.2M-15.4 3Q-13.6 5.4 -11 5.4M-15.4 4.6Q-13.4 7 -11 7" fill="none" stroke="#b98d4f" strokeWidth={0.3} />
      <path d={top} transform="translate(0 0.9)" fill="#6b4022" />
      <path d={top} fill={`url(#${id}top)`} stroke="#5a3318" strokeWidth={0.35} />
      <g clipPath={`url(#${id}clip)`} fill="none" stroke="#7a4826" strokeWidth={0.45} opacity={0.6}>
        <path d="M-17 -0.6L10 -6.4M-17 0.6L10 -5M-17 1.8L10 -3.8M-15 3L10 -2.8" />
        <path d="M-17 0L10 -5.8M-16 2.4L10 -3.2" stroke="#e6bf93" strokeWidth={0.35} />
      </g>
      <g strokeLinecap="round">
        <path d="M-9.4 13.6L13.6 6" stroke="#0b1220" strokeWidth={1.2} opacity={0.22} />
        <path d="M-10 12.2L13 4.6" stroke="#a57c46" strokeWidth={1.5} />
        <path d="M-10 12L13 4.4" stroke="#f0d8a6" strokeWidth={0.9} />
      </g>
      <circle cx={14.4} cy={4} r={2.3} fill="#e3c591" stroke="#a57c46" strokeWidth={0.35} />
      <circle cx={13.7} cy={3.2} r={0.8} fill="#ffffff" opacity={0.6} />
    </g>
  );
}
