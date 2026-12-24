import { useId } from "react";

/** Open laptop, drawn at about 1.3 times its real size. The user is at the top, so the screen is at the bottom. */
export default function LaptopArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <linearGradient id={`${id}case`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef1f5" />
          <stop offset="1" stopColor="#b4bcc7" />
        </linearGradient>
        <linearGradient id={`${id}screen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f172a" />
          <stop offset="1" stopColor="#1e3a5f" />
        </linearGradient>
      </defs>

      <path d="M-20-17H24L27 24H-21Z" fill="#0b1220" opacity={0.25} />
      <rect x={-22} y={-21} width={44} height={27} rx={2.4} fill={`url(#${id}case)`} stroke="#7b8593" strokeWidth={0.4} />
      <rect x={-7} y={-19.4} width={14} height={8} rx={1} fill="#dfe4ea" stroke="#94a3b8" strokeWidth={0.4} />
      <rect x={-19.4} y={-9.6} width={38.8} height={12.6} rx={1} fill="#15181c" />
      {[0, 1, 2, 3].flatMap((row) =>
        Array.from({ length: 13 }, (_, i) => {
          const isSpace = row === 0 && i > 3 && i < 9;
          return isSpace ? null : (
            <rect key={`${row},${i}`} x={-18.7 + i * 2.9} y={-9 + row * 2.9} width={2.5} height={2.4} rx={0.4} fill="#4b535f" />
          );
        }),
      )}
      <rect x={-7.1} y={-9} width={14.1} height={2.4} rx={0.4} fill="#4b535f" />
      <rect x={-17} y={5} width={34} height={2} rx={1} fill="#4b5563" />
      <path d="M-22 7H22L24.4 21Q24.6 23 22.6 23H-22.6Q-24.6 23-24.4 21Z" fill="#23272e" stroke="#9aa3b0" strokeWidth={0.6} />
      <path d="M-20.4 8.6H20.4L22.4 21.2H-22.4Z" fill={`url(#${id}screen)`} />
      {["#2dd4bf", "#fbbf24", "#fb7185"].map((color, row) => (
        <g key={color} fill={color}>
          {Array.from({ length: 16 }, (_, i) => {
            const height = 0.8 + ((i * 7 + row * 5) % 6) * 0.42;
            return <rect key={i} x={-18 + i * 2.3} y={11.4 + row * 3.6 - height / 2} width={1.3} height={height} rx={0.4} />;
          })}
        </g>
      ))}
      <line x1={5} x2={5} y1={8.8} y2={21} stroke="#ffffff" strokeWidth={0.5} />
    </g>
  );
}
