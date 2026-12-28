import { useRef, useState, type PointerEvent, type RefObject } from "react";
import type { StageItem } from "./equipment";
import { getItemsInArea, getSvgPosition, type StageArea, type StagePosition } from "./stageGeometry";
import { usePointerRelease } from "./usePointerRelease";
import { isOnItem } from "./useStageView";

type SelectionBoxOptions = {
  stage: RefObject<SVGSVGElement | null>;
  items: StageItem[];
  onSelect: (ids: string[]) => void;
};

/** Selecting several items by dragging a box around them, with Shift held. */
export function useSelectionBox({ stage, items, onSelect }: SelectionBoxOptions) {
  const start = useRef<(StagePosition & { pointerId: number }) | null>(null);
  const [box, setBox] = useState<StageArea | null>(null);

  function getPointer(event: PointerEvent) {
    const matrix = stage.current?.getScreenCTM();
    return matrix ? getSvgPosition(matrix, event.clientX, event.clientY) : null;
  }

  function cancelBox(event: { pointerId: number }) {
    if (start.current?.pointerId !== event.pointerId) return;
    start.current = null;
    setBox(null);
  }

  // After the handlers below, so it only finds boxes that they missed.
  usePointerRelease(cancelBox);

  const boxHandlers = {
    onPointerDown(event: PointerEvent) {
      if (!event.shiftKey || !event.isPrimary || event.button !== 0 || isOnItem(event.target)) return;

      const point = getPointer(event);
      if (!point) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      start.current = { ...point, pointerId: event.pointerId };
    },
    onPointerMove(event: PointerEvent) {
      const from = start.current;
      const to = getPointer(event);
      if (from?.pointerId !== event.pointerId || !to) return;

      setBox({
        x: Math.min(from.x, to.x),
        y: Math.min(from.y, to.y),
        width: Math.abs(to.x - from.x),
        height: Math.abs(to.y - from.y),
      });
    },
    onPointerUp(event: PointerEvent) {
      if (start.current?.pointerId !== event.pointerId) return;
      if (box) onSelect(getItemsInArea(items, box).map(({ id }) => id));
      cancelBox(event);
    },
    onPointerCancel: cancelBox,
  };

  return { box, boxHandlers };
}
