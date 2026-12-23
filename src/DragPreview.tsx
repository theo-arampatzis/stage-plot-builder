import { equipment } from "./equipment";
import type { DragPreviewState } from "./useEquipmentDrag";

export default function DragPreview({ x, y, scale, equipment: dragged }: DragPreviewState) {
  const { Art, box } = equipment[dragged.kind];
  const width = box.right - box.left;
  const height = box.bottom - box.top;

  return (
    <svg
      className="drag-preview"
      viewBox={`${box.left} ${box.top} ${width} ${height}`}
      width={width * scale}
      height={height * scale}
      aria-hidden="true"
      style={{ left: x + box.left * scale, top: y + box.top * scale }}
    >
      <Art />
    </svg>
  );
}
