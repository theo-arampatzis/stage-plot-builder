import type { RefObject } from "react";
import { equipment, type StageItem } from "./equipment";
import { getItemBox, labelOffset, stageBounds, stageViewBox } from "./stageGeometry";
import {
  getLabelX,
  labelFontSize,
  stageFontFamily,
  stageLetterSpacing,
} from "./stageLabel";
import type { EquipmentDrag } from "./useEquipmentDrag";

type StageCanvasProps = Pick<
  EquipmentDrag,
  "startEquipmentPointer" | "isEquipmentClick" | "equipmentPointerHandlers"
> & {
  stage: RefObject<SVGSVGElement | null>;
  items: StageItem[];
  selectedId: string | null;
  draggedId: string | null;
  onSelect: (id: string | null) => void;
};

const selectionPadding = 5;
const captionY = stageBounds.y + stageBounds.height + 48;

export default function StageCanvas({
  stage,
  items,
  selectedId,
  draggedId,
  onSelect,
  startEquipmentPointer,
  isEquipmentClick,
  equipmentPointerHandlers,
}: StageCanvasProps) {
  const { x: viewX, y: viewY, width: viewWidth, height: viewHeight } = stageViewBox;

  return (
    <svg
      ref={stage}
      className="stage-canvas"
      viewBox={`${viewX} ${viewY} ${viewWidth} ${viewHeight}`}
      fontFamily={stageFontFamily}
      letterSpacing={stageLetterSpacing}
    >
      <rect
        {...stageBounds}
        fill="#f8fafc"
        stroke="#334155"
        strokeWidth={1.5}
        onClick={() => onSelect(null)}
      />
      <text
        className="stage-caption"
        x={stageBounds.x + stageBounds.width / 2}
        y={captionY}
        textAnchor="middle"
        fontSize={24}
      >
        Audience / Front of Stage
      </text>
      <text
        className="stage-caption"
        x={stageBounds.x + stageBounds.width}
        y={captionY}
        textAnchor="end"
        fontSize={16}
      >
        {stageBounds.width / 100} × {stageBounds.height / 100} m
      </text>
      {items.map((item) => {
        const { id, kind, x, y, label, rotation = 0, labelHidden } = item;
        const { Art, box } = equipment[kind];
        const rotatedBox = getItemBox(item);
        const area = {
          x: box.left,
          y: box.top,
          width: box.right - box.left,
          height: box.bottom - box.top,
        };

        return (
          <g
            key={id}
            className="stage-item"
            opacity={draggedId === id ? 0 : undefined}
            onClick={(event) => {
              if (isEquipmentClick(event)) onSelect(id);
            }}
            onPointerDown={(event) => startEquipmentPointer(event, item)}
            {...equipmentPointerHandlers}
          >
            <g transform={`translate(${x} ${y}) rotate(${rotation})`}>
              {/* Makes the gaps in the artwork easy to grab. */}
              <rect {...area} fill="transparent" />
              {selectedId === id && (
                <rect
                  className="selection-highlight"
                  x={area.x - selectionPadding}
                  y={area.y - selectionPadding}
                  width={area.width + selectionPadding * 2}
                  height={area.height + selectionPadding * 2}
                  rx={6}
                  fill="#dbeafe"
                  stroke="#2563eb"
                  strokeWidth={1.5}
                />
              )}
              <Art />
            </g>
            {!labelHidden && (
              <text
                x={getLabelX(label, x + (rotatedBox.left + rotatedBox.right) / 2)}
                y={y + rotatedBox.bottom + labelOffset}
                textAnchor="middle"
                fontSize={labelFontSize}
                fill="#1e293b"
              >
                {label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
