import type { RefObject } from "react";
import { equipment, getArtBox, getItemName } from "./equipment";
import SelectionFrame from "./SelectionFrame";
import {
  getAudienceCaption,
  getItemBox,
  getLabelScale,
  getTextScale,
  isNarrowStage,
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
import type { StageViewControls } from "./useStageView";
import type { GetHandleProps } from "./useTurnHandle";

type StageCanvasProps = Pick<
  EquipmentDrag,
  "startEquipmentPointer" | "isEquipmentClick" | "equipmentPointerHandlers"
> & {
  svg: RefObject<SVGSVGElement | null>;
  plot: StagePlot;
  isGridOn: boolean;
  selectedId: string | null;
  draggedId: string | null;
  onSelect: (id: string) => void;
  view: StageViewControls;
  getHandleProps: GetHandleProps;
};

export default function StageCanvas({
  svg,
  plot: { stage, audience = [], items },
  isGridOn,
  selectedId,
  draggedId,
  onSelect,
  view: { area, zoom, showPoint, viewHandlers },
  getHandleProps,
  startEquipmentPointer,
  isEquipmentClick,
  equipmentPointerHandlers,
}: StageCanvasProps) {
  const textScale = getTextScale(stage);
  const labelScale = getLabelScale(stage);
  const captionY = stage.height + 48 * textScale;
  const selectedItem = items.find((item) => item.id === selectedId);

  return (
    <svg
      ref={svg}
      className={zoom > 1 ? "stage-canvas zoomed" : "stage-canvas"}
      viewBox={`${area.x} ${area.y} ${area.width} ${area.height}`}
      fontFamily={stageFontFamily}
      letterSpacing={stageLetterSpacing * textScale}
      role="group"
      aria-label="Stage"
      tabIndex={-1}
      {...viewHandlers}
    >
      <rect
        width={stage.width}
        height={stage.height}
        fill="#f8fafc"
        stroke="#334155"
        strokeWidth={1.5 * textScale}
      />
      {isGridOn && <StageGrid stage={stage} />}
      <text
        className="stage-caption"
        x={stage.width / 2}
        y={captionY}
        textAnchor="middle"
        fontSize={24 * textScale}
      >
        Audience
      </text>
      <text
        className="stage-caption"
        x={stage.width}
        y={captionY + (isNarrowStage(stage) ? 22 * textScale : 0)}
        textAnchor="end"
        fontSize={16 * textScale}
      >
        {stage.width / 100} × {stage.height / 100} m
      </text>
      {audience.map((side) => {
        const { x, y, rotation, fontSize } = getAudienceCaption(side, stage);
        return (
          <text
            key={side}
            className="stage-caption"
            transform={`translate(${x} ${y}) rotate(${rotation})`}
            textAnchor="middle"
            fontSize={fontSize}
          >
            Audience
          </text>
        );
      })}
      {items.map((item) => {
        const { id, kind, x, y, label, rotation = 0, labelHidden, character, size } = item;
        const { Art } = equipment[kind];
        const box = getArtBox(item);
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
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible")) showPoint(item);
            }}
            onKeyDown={(event) => {
              if (event.key !== "Enter" && event.key !== " ") return;
              event.preventDefault();
              onSelect(id);
            }}
            onPointerDown={(event) => startEquipmentPointer(event, item)}
            {...equipmentPointerHandlers}
          >
            <g transform={`translate(${x} ${y}) rotate(${rotation})`}>
              {/* Makes the gaps in the artwork easy to grab. */}
              <rect
                x={box.left}
                y={box.top}
                width={box.right - box.left}
                height={box.bottom - box.top}
                fill="transparent"
              />
              <Art character={character} size={size} />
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
      {selectedItem && selectedItem.id !== draggedId && area.pixel > 0 && (
        <SelectionFrame
          item={selectedItem}
          area={area}
          getHandleProps={getHandleProps}
        />
      )}
    </svg>
  );
}
