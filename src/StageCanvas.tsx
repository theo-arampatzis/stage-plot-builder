import { useEffect, useState, type CSSProperties, type RefObject } from "react";
import { equipment, getItemName } from "./equipment";
import SelectionHandles from "./SelectionHandles";
import {
  getItemBox,
  getLabelScale,
  getStageViewBox,
  getTextScale,
  labelOffset,
} from "./stageGeometry";
import StageGrid from "./StageGrid";
import {
  getLabelX,
  labelFontSize,
  stageFontFamily,
  stageLetterSpacing,
} from "./stageLabel";
import type { StagePlot } from "./stagePlot";
import type { EquipmentDrag } from "./useEquipmentDrag";
import type { GetHandleProps } from "./useTransformHandles";

type StageCanvasProps = Pick<
  EquipmentDrag,
  "startEquipmentPointer" | "isEquipmentClick" | "equipmentPointerHandlers"
> & {
  svg: RefObject<SVGSVGElement | null>;
  plot: StagePlot;
  isGridOn: boolean;
  selectedId: string | null;
  draggedId: string | null;
  onSelect: (id: string | null) => void;
  getHandleProps: GetHandleProps;
};

function useElementWidth(element: RefObject<Element | null>) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!element.current) return;

    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [element]);

  return width;
}

export default function StageCanvas({
  svg,
  plot: { stage, items },
  isGridOn,
  selectedId,
  draggedId,
  onSelect,
  getHandleProps,
  startEquipmentPointer,
  isEquipmentClick,
  equipmentPointerHandlers,
}: StageCanvasProps) {
  const width = useElementWidth(svg);
  const view = getStageViewBox(stage);
  const textScale = getTextScale(stage);
  const labelScale = getLabelScale(stage);
  const captionY = stage.height + 48 * textScale;
  const selectedItem = items.find((item) => item.id === selectedId);

  return (
    <svg
      ref={svg}
      className="stage-canvas"
      viewBox={`${view.x} ${view.y} ${view.width} ${view.height}`}
      fontFamily={stageFontFamily}
      letterSpacing={stageLetterSpacing * textScale}
      role="group"
      aria-label="Stage"
      tabIndex={-1}
      style={{ "--aspect": view.width / view.height } as CSSProperties}
    >
      <rect
        width={stage.width}
        height={stage.height}
        fill="#f8fafc"
        stroke="#334155"
        strokeWidth={1.5 * textScale}
        onClick={() => onSelect(null)}
      />
      {isGridOn && <StageGrid stage={stage} />}
      <text
        className="stage-caption"
        x={stage.width / 2}
        y={captionY}
        textAnchor="middle"
        fontSize={24 * textScale}
      >
        Audience / Front of Stage
      </text>
      <text
        className="stage-caption"
        x={stage.width}
        y={captionY + (stage.width < 600 * textScale ? 22 * textScale : 0)}
        textAnchor="end"
        fontSize={16 * textScale}
      >
        {stage.width / 100} × {stage.height / 100} m
      </text>
      {items.map((item) => {
        const { id, kind, x, y, label, rotation = 0, scale = 1, labelHidden } = item;
        const { Art, box } = equipment[kind];
        const itemBox = getItemBox(item);

        return (
          <g
            key={id}
            className="stage-item"
            role="button"
            tabIndex={0}
            aria-label={getItemName(item)}
            aria-pressed={selectedId === id}
            opacity={draggedId === id ? 0 : undefined}
            onClick={(event) => {
              if (isEquipmentClick(event)) onSelect(id);
            }}
            onKeyDown={(event) => {
              if (event.key !== "Enter" && event.key !== " ") return;
              event.preventDefault();
              onSelect(id);
            }}
            onPointerDown={(event) => startEquipmentPointer(event, item)}
            {...equipmentPointerHandlers}
          >
            <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
              {/* Makes the gaps in the artwork easy to grab. */}
              <rect
                x={box.left}
                y={box.top}
                width={box.right - box.left}
                height={box.bottom - box.top}
                fill="transparent"
              />
              <Art />
            </g>
            {!labelHidden && (
              <text
                x={getLabelX(label, x + (itemBox.left + itemBox.right) / 2, stage)}
                y={y + itemBox.bottom + labelOffset * labelScale}
                textAnchor="middle"
                fontSize={labelFontSize * labelScale}
                letterSpacing={stageLetterSpacing * labelScale}
                fill="#1e293b"
              >
                {label}
              </text>
            )}
          </g>
        );
      })}
      {selectedItem && selectedItem.id !== draggedId && width > 0 && (
        <SelectionHandles
          item={selectedItem}
          pixel={view.width / width}
          getHandleProps={getHandleProps}
        />
      )}
    </svg>
  );
}
