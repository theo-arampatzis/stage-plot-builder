import { equipment } from "./equipment";
import { getItemBox } from "./stageGeometry";
import type { DragPreviewState } from "./useEquipmentDrag";

export default function DragPreview({ x, y, scale, equipment: dragged }: DragPreviewState) {
  const { Art } = equipment[dragged.kind];
  const box = getItemBox(dragged);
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
      <g transform={`rotate(${dragged.rotation ?? 0})`}>
        <Art character={dragged.character} size={dragged.size} />
      </g>
    </svg>
  );
}
