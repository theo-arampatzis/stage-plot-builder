import { getTextScale, gridStep } from "./stageGeometry";
import type { StageSize } from "./stagePlot";

// Counted from the middle, so the grid is the same on both sides.
function getLines(length: number) {
  const count = Math.ceil(length / 2 / gridStep) - 1;
  return Array.from({ length: count * 2 + 1 }, (_, i) => length / 2 + (i - count) * gridStep);
}

/** Lines every half metre, with the centre lines marked. */
export default function StageGrid({ stage }: { stage: StageSize }) {
  const { width, height } = stage;
  const scale = getTextScale(stage);

  return (
    <g className="stage-grid" pointerEvents="none" fill="none">
      <path
        d={[
          ...getLines(width).map((x) => `M${x} 0V${height}`),
          ...getLines(height).map((y) => `M0 ${y}H${width}`),
        ].join("")}
        stroke="#e2e8f0"
        strokeWidth={0.8 * scale}
      />
      <path
        d={`M${width / 2} 0V${height}M0 ${height / 2}H${width}`}
        stroke="#94a3b8"
        strokeWidth={scale}
        strokeDasharray={`${6 * scale} ${5 * scale}`}
      />
    </g>
  );
}
