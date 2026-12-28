import { getArtBox, type StageItem } from "./equipment";
import type { StagePosition } from "./stageGeometry";
import type { StageViewControls } from "./useStageView";
import type { GetHandleProps } from "./useTurnHandle";

type SelectionFrameProps = {
  item: StageItem;
  /** The visible part of the stage, and its centimetres per screen pixel. */
  area: StageViewControls["area"];
  /** Left out when several items are selected, which only the bar above and the R key turn. */
  getHandleProps?: GetHandleProps;
};

/** A frame around a selected item, with a handle for turning it. The bar above can turn it too. */
export default function SelectionFrame({ item, area, getHandleProps }: SelectionFrameProps) {
  const { x, y, rotation = 0 } = item;
  const box = getArtBox(item);
  const { pixel } = area;
  // Fingers need more room than a mouse pointer.
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const size = (isTouch ? 1.6 : 1) * pixel;
  const reach = (isTouch ? 24 : 13) * pixel;
  const stem = (isTouch ? 30 : 20) * pixel;
  // On small screens the frame stays closer, so it does not cross the label.
  const gap = Math.min(5 * pixel, 6);
  const left = box.left - gap;
  const top = box.top - gap;
  const right = box.right + gap;
  const bottom = box.bottom + gap;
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

  // At the edge of the screen, the handle moves to the other side of the item.
  const stems = [
    { x: middle, from: top, y: top - stem },
    { x: middle, from: bottom, y: bottom + stem },
  ];
  const turnHandle = stems.find(isVisible) ?? stems[0];

  return (
    <g
      className="selection-frame"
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
      {getHandleProps && (
        <>
          <line x1={middle} x2={middle} y1={turnHandle.from} y2={turnHandle.y} />
          <g
            className="rotate-handle"
            transform={`translate(${turnHandle.x} ${turnHandle.y})`}
            {...getHandleProps(item)}
          >
            <circle r={reach} fill="transparent" stroke="none" />
            <circle r={6 * size} fill="#ffffff" />
          </g>
        </>
      )}
    </g>
  );
}
