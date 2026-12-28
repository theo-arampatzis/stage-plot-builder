import { useRef, type PointerEvent, type RefObject } from "react";
import type { StageItem } from "./equipment";
import { getDraggedRotation, rotationStep, type ItemTurn } from "./stageEditing";
import { getSvgPosition, type StagePosition } from "./stageGeometry";
import { usePointerRelease } from "./usePointerRelease";

type HandleDrag = {
  pointerId: number;
  /** The item as it was when the drag started. */
  item: StageItem;
  from: StagePosition;
};

type TurnHandleOptions = {
  stage: RefObject<SVGSVGElement | null>;
  isSnapping: boolean;
  onTurn: (id: string, turn: ItemTurn) => void;
  onTurnEnd: () => void;
};

/** Turning the selected item by dragging its handle. */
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

  function getHandleProps(item: StageItem) {
    return {
      onPointerDown(event: PointerEvent) {
        if (!event.isPrimary || event.button !== 0 || handleDrag.current) return;

        const from = getPointer(event);
        if (!from) return;

        event.currentTarget.setPointerCapture(event.pointerId);
        handleDrag.current = { pointerId: event.pointerId, item, from };
      },
      onPointerMove(event: PointerEvent) {
        const drag = handleDrag.current;
        const to = getPointer(event);
        if (drag?.pointerId !== event.pointerId || !to) return;

        // Always starts from the original item, so the result doesn't drift during the drag.
        const { id, x, y } = drag.item;
        const step = isSnapping ? rotationStep : 1;
        onTurn(id, { x, y, rotation: getDraggedRotation(drag.item, drag.from, to, step) });
      },
      onPointerUp: endHandleDrag,
      onPointerCancel: endHandleDrag,
      onLostPointerCapture: endHandleDrag,
    };
  }

  /** Puts the item back as it was. */
  function cancelHandleDrag() {
    if (!handleDrag.current) return;

    const { id, x, y, rotation = 0 } = handleDrag.current.item;
    handleDrag.current = null;
    onTurn(id, { x, y, rotation });
    onTurnEnd();
  }

  return { getHandleProps, cancelHandleDrag };
}

export type GetHandleProps = ReturnType<typeof useTurnHandle>["getHandleProps"];
