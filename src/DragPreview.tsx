import { stageSymbols } from "./equipment";
import type { DragPreviewState } from "./useEquipmentDrag";

export default function DragPreview({ x, y, scale, equipment }: DragPreviewState) {
  const Symbol = stageSymbols[equipment.kind];

  return (
    <svg
      className="drag-preview"
      viewBox="-36 -24 72 48"
      width={72 * scale}
      height={48 * scale}
      aria-hidden="true"
      style={{
        position: "fixed",
        left: x,
        top: y,
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 1,
      }}
    >
      <Symbol x={0} y={0} />
    </svg>
  );
}
