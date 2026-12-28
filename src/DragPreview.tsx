import { equipment } from "./equipment";
import { getItemBox } from "./stageGeometry";
import type { DragPreviewState } from "./useEquipmentDrag";

export default function DragPreview({ scale, parts }: DragPreviewState) {
  return parts.map(({ x, y, equipment: dragged }) => {
    const { Art } = equipment[dragged.kind];
    const box = getItemBox(dragged);
    const width = box.right - box.left;
    const height = box.bottom - box.top;

    return (
      <svg
        key={"id" in dragged ? dragged.id : dragged.kind}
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
  });
}
