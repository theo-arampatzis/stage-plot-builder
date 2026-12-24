import { equipment, type StageItem } from "./equipment";
import type { StagePosition } from "./stageGeometry";
import type { StageViewControls } from "./useStageView";
import type { GetHandleProps } from "./useTransformHandles";

type SelectionHandlesProps = {
  item: StageItem;
  /** The visible part of the stage, and its centimetres per screen pixel. */
  area: StageViewControls["area"];
  getHandleProps: GetHandleProps;
};

/** Handles for turning and resizing the selected item. The bar above the stage offers the same. */
export default function SelectionHandles({ item, area, getHandleProps }: SelectionHandlesProps) {
  const { kind, x, y, rotation = 0, scale = 1 } = item;
  const { box } = equipment[kind];
  const { pixel } = area;
  // Fingers need more room than a mouse pointer.
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const size = (isTouch ? 1.6 : 1) * pixel;
  const reach = (isTouch ? 24 : 13) * pixel;
  const stem = (isTouch ? 30 : 20) * pixel;
  const cornerGap = (isTouch ? 7 : 0) * pixel;
  // On small screens the frame stays closer, so it does not cross the label.
  const gap = Math.min(5 * pixel, 6);
  const left = box.left * scale - gap;
  const top = box.top * scale - gap;
  const right = box.right * scale + gap;
  const bottom = box.bottom * scale + gap;
  const middle = (left + right) / 2;

  function isVisible(handle: StagePosition) {
    const angle = (rotation * Math.PI) / 180;
    const handleX = x + handle.x * Math.cos(angle) - handle.y * Math.sin(angle);
    const handleY = y + handle.x * Math.sin(angle) + handle.y * Math.cos(angle);
    const margin = 6 * size;
    return (
      handleX > area.x + margin &&
      handleX < area.x + area.width - margin &&
      handleY > area.y + margin &&
      handleY < area.y + area.height - margin
    );
  }

  // At the edge of the screen, a handle moves to another side of the item.
  const stems = [
    { x: middle, from: top, y: top - stem },
    { x: middle, from: bottom, y: bottom + stem },
  ];
  const corners = [
    { x: right + cornerGap, y: bottom + cornerGap },
    { x: left - cornerGap, y: bottom + cornerGap },
    { x: right + cornerGap, y: top - cornerGap },
    { x: left - cornerGap, y: top - cornerGap },
  ];
  const turnHandle = stems.find(isVisible) ?? stems[0];
  const handles = [
    { mode: "rotate", ...turnHandle },
    { mode: "resize", ...(corners.find(isVisible) ?? corners[0]) },
  ] as const;

  return (
    <g
      className="selection-handles"
      aria-hidden="true"
      transform={`translate(${x} ${y}) rotate(${rotation})`}
      stroke="#2563eb"
      strokeWidth={1.5 * pixel}
    >
      <rect
        x={left}
        y={top}
        width={right - left}
        height={bottom - top}
        rx={5 * pixel}
        fill="none"
        pointerEvents="none"
      />
      <line x1={middle} x2={middle} y1={turnHandle.from} y2={turnHandle.y} />
      {handles.map(({ mode, x, y }) => (
        <g
          key={mode}
          className={`${mode}-handle`}
          transform={`translate(${x} ${y})`}
          {...getHandleProps(item, mode)}
        >
          <circle r={reach} fill="transparent" stroke="none" />
          {mode === "rotate" ? (
            <circle r={6 * size} fill="#ffffff" />
          ) : (
            <rect
              x={-5.5 * size}
              y={-5.5 * size}
              width={11 * size}
              height={11 * size}
              rx={2.5 * size}
              fill="#ffffff"
            />
          )}
        </g>
      ))}
    </g>
  );
}
