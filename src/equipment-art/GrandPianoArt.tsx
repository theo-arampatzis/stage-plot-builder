import { useId } from "react";
import PianoKeys from "./PianoKeys";

const rim = "M-74-76Q-74-78-72-78H72Q74-78 74-76V32C74 64 54 78 37 78C12 78 12 52-3 31C-20 8-74 22-74-22Z";
const inside = "M-67-41H67V32C67 58 50 71 37 71C19 71 18 47 3 26C-15 0-67 13-67-23Z";

/** Grand piano from above with the lid removed, about 148 × 156 cm. The player sits at the top. */
export default function GrandPianoArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}case`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4b535f" />
          <stop offset="0.3" stopColor="#1c1f24" />
          <stop offset="1" stopColor="#08090b" />
        </linearGradient>
        <linearGradient id={`${id}wood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9a05c" />
          <stop offset="1" stopColor="#9c6229" />
        </linearGradient>
        <linearGradient id={`${id}plate`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3d98f" />
          <stop offset="1" stopColor="#b98a35" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d={inside} />
        </clipPath>
      </defs>

      <path d={rim} transform="translate(3 4)" fill="#0b1220" opacity={0.26} />
      <path d={rim} fill={`url(#${id}case)`} stroke="#050607" strokeWidth={0.6} />
      <path d={rim} transform="scale(0.978)" fill="none" stroke="#8b95a3" strokeWidth={0.5} opacity={0.7} />

      <path d={inside} fill={`url(#${id}wood)`} />
      <g clipPath={`url(#${id}clip)`}>
        <path d={inside} fill="none" stroke={`url(#${id}plate)`} strokeWidth={11} />
        <rect x={-68} y={-42} width={136} height={16} fill={`url(#${id}plate)`} />
        <path d="M-34-30L-30 14M-2-30L8 34M32-30L42 72" stroke={`url(#${id}plate)`} strokeWidth={4} />
        <path d="M-58-4C-30-4-8 6 8 28C18 44 24 54 38 58" fill="none" stroke="#5b3514" strokeWidth={2.4} strokeLinecap="round" />
        {Array.from({ length: 50 }, (_, i) => {
          const x = -63 + i * 2.57;
          return <line key={i} x1={x} x2={x + 5} y1={-34} y2={76} stroke={i > 34 ? "#a45f2a" : "#f8fafc"} strokeWidth={i > 34 ? 0.55 : 0.32} />;
        })}
        {[-39, -37].map((y) => (
          <line key={y} x1={-64} x2={64} y1={y} y2={y} stroke="#59626f" strokeWidth={1} strokeDasharray="1 1.57" />
        ))}
        <rect x={-64} y={-29} width={128} height={4} rx={1} fill="#7f1d1d" />
        <path d="M-64-28.6H64" stroke="#1c1f24" strokeWidth={0.8} strokeDasharray="2 0.57" />
      </g>
      <path d={inside} fill="none" stroke="#050607" strokeWidth={0.7} />

      <rect x={-63.6} y={-75.6} width={127.2} height={17.6} rx={0.8} fill="#050607" />
      <g transform="scale(-1 1)">
        <PianoKeys left={-63} top={-75} width={126} height={16} count={52} firstNote={0} />
      </g>
      <rect x={-67} y={-58} width={134} height={13} rx={1.4} fill={`url(#${id}case)`} stroke="#59626f" strokeWidth={0.4} />
      <rect x={-24} y={-55} width={48} height={6} rx={1} fill="#15181c" stroke="#6b7482" strokeWidth={0.4} />
      <path d="M-20-54.4H-1V-49.6H-20ZM1-54.4H20V-49.6H1Z" fill="#f8fafc" />
      <path d="M-18-53.2H-3M-18-52H-3M-18-50.8H-3M3-53.2H18M3-52H18M3-50.8H18" stroke="#64748b" strokeWidth={0.3} />
    </g>
  );
}
