import { useId } from "react";
import { getFramePaths } from "./framePaths";
import { RoundShade } from "./Shade";

const r = 23;
const depth = 5.5;

/** Frame drum with a mottled skin, seen at an angle. */
export default function FrameDrumArt() {
  const id = useId();
  const { outside } = getFramePaths(r, depth);

  return (
    <g transform="rotate(-10) scale(0.93 1)">
      <defs>
        <RoundShade id={`${id}skin`} colors={["#f3f8f6", "#dfe9e6", "#bccac6"]} />
      </defs>
      <path d={outside} transform="translate(1.4 3)" fill="#0b1220" opacity={0.28} />
      <path d={outside} fill="#2e2c28" stroke="#100f0d" strokeWidth={0.4} />
      <path d={`M${-depth / 2 + 1.6} ${-r + 1}A${r} ${r} 0 0 0 ${-depth / 2 + 1.6} ${r - 1}`} fill="none" stroke="#625d53" strokeWidth={0.6} />
      <circle cx={depth / 2} r={r} fill="#141311" />
      <circle cx={depth / 2 + 0.3} r={r - 0.9} fill={`url(#${id}skin)`} />
      {/* Pale fibres in the skin. */}
      <g transform={`translate(${depth / 2} 0)`}>
        {Array.from({ length: 46 }, (_, i) => {
          const far = Math.sqrt((i + 0.5) / 46) * (r - 5.4);
          return (
            <ellipse
              key={i}
              transform={`rotate(${i * 137.5}) translate(${far} 0) rotate(${i * 71})`}
              rx={3.4 + (i % 4)}
              ry={1 + (i % 3) * 0.9}
              fill={i % 3 ? "#ffffff" : "#a9bdb8"}
              opacity={i % 3 ? 0.2 : 0.13}
            />
          );
        })}
        {Array.from({ length: 26 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 137.5}) translate(${Math.sqrt((i + 0.5) / 26) * (r - 6)} 0) rotate(${i * 53})`}
            d="M-4 0Q-1 1.4 4 -0.6"
            fill="none"
            stroke="#ffffff"
            strokeWidth={0.28}
            opacity={0.8}
          />
        ))}
      </g>
    </g>
  );
}
