import type { RefObject } from "react";
import { equipmentLayout, stageSymbols, type StageItem } from "./equipment";
import { stageBounds } from "./stageGeometry";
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
  return (
    <svg
      ref={stage}
      className="stage-canvas"
      viewBox="0 0 600 400"
      fontFamily={stageFontFamily}
      letterSpacing={stageLetterSpacing}
    >
      <rect
        {...stageBounds}
        fill="#f1f5f9"
        stroke="#334155"
        onClick={() => onSelect(null)}
      />
      <text className="stage-caption" x={300} y={375} textAnchor="middle" fontSize={18}>
        Audience / Front of Stage
      </text>
      {items.map((item) => {
        const { id, kind, x, y, label } = item;
        const Symbol = stageSymbols[kind];

        return (
          <g
            key={id}
            opacity={draggedId === id ? 0 : undefined}
            onClick={(event) => {
              if (isEquipmentClick(event)) onSelect(id);
            }}
            onPointerDown={(event) => startEquipmentPointer(event, item)}
            {...equipmentPointerHandlers}
            style={{ cursor: "grab", touchAction: "none", userSelect: "none" }}
          >
            {selectedId === id && (
              <circle
                className="selection-highlight"
                cx={x}
                cy={y}
                r={32}
                fill="#dbeafe"
                pointerEvents="none"
              />
            )}
            <Symbol x={x} y={y} />
            <text
              x={getLabelX(label, x)}
              y={y + equipmentLayout[kind].labelY}
              textAnchor="middle"
              fontSize={labelFontSize}
              fill="#334155"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
