import { useRef, type PointerEvent, type RefObject } from "react";
import type { StageItem } from "./equipment";
import { getDraggedRotation, rotationStep } from "./stageEditing";
import { getMiddle, getSvgPosition, type StagePosition } from "./stageGeometry";
import { usePointerRelease } from "./usePointerRelease";

type HandleDrag = {
  pointerId: number;
  /** The items as they were when the drag started. */
  items: StageItem[];
  from: StagePosition;
};

type TurnHandleOptions = {
  stage: RefObject<SVGSVGElement | null>;
  isSnapping: boolean;
  /** Turns the items from how they were when the drag started. */
  onTurn: (items: StageItem[], degrees: number) => void;
  onTurnEnd: () => void;
};

/** Turning the selected items by dragging their handle. */
export function useTurnHandle({
  stage,
  isSnapping,
  onTurn,
  onTurnEnd,
}: TurnHandleOptions) {
  const handleDrag = useRef<HandleDrag | null>(null);

  function getPointer(event: PointerEvent) {
    const screenMatrix = stage.current?.getScreenCTM();
    return screenMatrix ? getSvgPosition(screenMatrix, event.clientX, event.clientY) : null;
  }

  function endHandleDrag(event: { pointerId: number }) {
    if (handleDrag.current?.pointerId !== event.pointerId) return;

    handleDrag.current = null;
    onTurnEnd();
  }

  usePointerRelease(endHandleDrag);

  function getHandleProps(items: StageItem[]) {
    return {
      onPointerDown(event: PointerEvent) {
        if (!event.isPrimary || event.button !== 0 || handleDrag.current) return;

        const from = getPointer(event);
        if (!from) return;

        event.currentTarget.setPointerCapture(event.pointerId);
        handleDrag.current = { pointerId: event.pointerId, items, from };
      },
      onPointerMove(event: PointerEvent) {
        const drag = handleDrag.current;
        const to = getPointer(event);
        if (drag?.pointerId !== event.pointerId || !to) return;

        // Always starts from the original items, so the result doesn't drift during the drag.
        const { items, from } = drag;
        const start = items.length === 1 ? items[0] : { ...getMiddle(items), rotation: 0 };
        const rotation = getDraggedRotation(start, from, to, isSnapping ? rotationStep : 1);
        onTurn(items, rotation - (start.rotation ?? 0));
      },
      onPointerUp: endHandleDrag,
      onPointerCancel: endHandleDrag,
      onLostPointerCapture: endHandleDrag,
    };
  }

  /** Puts the items back as they were. */
  function cancelHandleDrag() {
    if (!handleDrag.current) return;

    onTurn(handleDrag.current.items, 0);
    handleDrag.current = null;
    onTurnEnd();
  }

  return { getHandleProps, cancelHandleDrag };
}

export type GetHandleProps = ReturnType<typeof useTurnHandle>["getHandleProps"];
