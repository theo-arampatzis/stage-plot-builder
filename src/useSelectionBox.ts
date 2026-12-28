import { useRef, useState, type PointerEvent, type RefObject } from "react";
import type { StageItem } from "./equipment";
import { getItemsInArea, getSvgPosition, type StageArea, type StagePosition } from "./stageGeometry";
import { usePointerRelease } from "./usePointerRelease";
import { isBetweenItems, isOnItem, isSelectingDrag, moveThreshold } from "./useStageView";

type SelectionBoxOptions = {
  stage: RefObject<SVGSVGElement | null>;
  items: StageItem[];
  /** With Shift, the items are added to the ones that are selected. */
  onSelect: (ids: string[], isAdding: boolean) => void;
};

/** Selecting several items by dragging a box around them. */
export function useSelectionBox({ stage, items, onSelect }: SelectionBoxOptions) {
  const start = useRef<(StagePosition & { pointerId: number; clientX: number; clientY: number }) | null>(null);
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
      if (!isSelectingDrag(event) || !event.isPrimary || event.button !== 0) return;
      // Between selected items, a drag moves them unless Shift is held.
      if (isOnItem(event.target) || (isBetweenItems(event.target) && !event.shiftKey)) return;

      const point = getPointer(event);
      if (!point) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      const { pointerId, clientX, clientY } = event;
      start.current = { ...point, pointerId, clientX, clientY };
    },
    onPointerMove(event: PointerEvent) {
      const from = start.current;
      const to = getPointer(event);
      if (from?.pointerId !== event.pointerId || !to) return;

      const distance = Math.hypot(event.clientX - from.clientX, event.clientY - from.clientY);
      if (!box && distance < moveThreshold) return;

      setBox({
        x: Math.min(from.x, to.x),
        y: Math.min(from.y, to.y),
        width: Math.abs(to.x - from.x),
        height: Math.abs(to.y - from.y),
      });
    },
    onPointerUp(event: PointerEvent) {
      if (start.current?.pointerId !== event.pointerId) return;
      if (box) onSelect(getItemsInArea(items, box).map(({ id }) => id), event.shiftKey);
      cancelBox(event);
    },
    onPointerCancel: cancelBox,
  };

  return { box, boxHandlers };
}
