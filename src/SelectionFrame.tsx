import type { StagePosition } from "./stageGeometry";
import type { StageViewControls } from "./useStageView";
import type { GetHandleProps } from "./useTurnHandle";

type SelectionFrameProps = StagePosition & {
  rotation?: number;
  /** Its edges before turning, measured from the position. */
  box: { left: number; top: number; right: number; bottom: number };
  /** A frame around several items, which also have their own. */
  isGroup?: boolean;
  /** The visible part of the stage, and its centimetres per screen pixel. */
  area: StageViewControls["area"];
  /** Left out when the handle is on the frame around the group. */
  handleProps?: ReturnType<GetHandleProps>;
};

/** A frame around what is selected, with a handle for turning it. The bar above can turn it too. */
export default function SelectionFrame({
  x,
  y,
  rotation = 0,
  box,
  isGroup = false,
  area,
  handleProps,
}: SelectionFrameProps) {
  const { pixel } = area;
  // Fingers need more room than a mouse pointer.
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const size = (isTouch ? 1.6 : 1) * pixel;
  const reach = (isTouch ? 24 : 13) * pixel;
  const stem = (isTouch ? 30 : 20) * pixel;
  // On small screens the frame stays closer, so it does not cross the label.
  const gap = Math.min(5 * pixel, 6) * (isGroup ? 2 : 1);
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
        strokeDasharray={isGroup ? `${6 * pixel} ${4 * pixel}` : undefined}
        pointerEvents="none"
      />
      {handleProps && (
        <>
          <line x1={middle} x2={middle} y1={turnHandle.from} y2={turnHandle.y} />
          <g
            className="rotate-handle"
            transform={`translate(${turnHandle.x} ${turnHandle.y})`}
            {...handleProps}
          >
            <circle r={reach} fill="transparent" stroke="none" />
            <circle r={6 * size} fill="#ffffff" />
          </g>
        </>
      )}
    </g>
  );
}
