import { useRef, type PointerEvent, type RefObject } from "react";
import type { StageItem } from "./equipment";
import {
  getDraggedRotation,
  getDraggedScale,
  rotationStep,
  type ItemTransform,
} from "./stageEditing";
import { getSvgPosition, type StagePosition } from "./stageGeometry";
import { usePointerRelease } from "./usePointerRelease";

type HandleDrag = {
  pointerId: number;
  mode: "rotate" | "resize";
  /** The item as it was when the drag started. */
  item: StageItem;
  from: StagePosition;
};

type TransformHandlesOptions = {
  stage: RefObject<SVGSVGElement | null>;
  isSnapping: boolean;
  onTransform: (id: string, transform: ItemTransform) => void;
  onTransformEnd: () => void;
};

export function useTransformHandles({
  stage,
  isSnapping,
  onTransform,
  onTransformEnd,
}: TransformHandlesOptions) {
  const handleDrag = useRef<HandleDrag | null>(null);

  function getPointer(event: PointerEvent) {
    const screenMatrix = stage.current?.getScreenCTM();
    return screenMatrix ? getSvgPosition(screenMatrix, event.clientX, event.clientY) : null;
  }

  function endHandleDrag(event: { pointerId: number }) {
    if (handleDrag.current?.pointerId !== event.pointerId) return;

    handleDrag.current = null;
    onTransformEnd();
  }

  usePointerRelease(endHandleDrag);

  function getHandleProps(item: StageItem, mode: HandleDrag["mode"]) {
    return {
      onPointerDown(event: PointerEvent) {
        if (!event.isPrimary || event.button !== 0 || handleDrag.current) return;

        const from = getPointer(event);
        if (!from) return;

        event.currentTarget.setPointerCapture(event.pointerId);
        handleDrag.current = { pointerId: event.pointerId, mode, item, from };
      },
      onPointerMove(event: PointerEvent) {
        const drag = handleDrag.current;
        const to = getPointer(event);
        if (drag?.pointerId !== event.pointerId || !to) return;

        // Always starts from the original item, so the result doesn't drift during the drag.
        const { id, x, y, rotation = 0, scale = 1 } = drag.item;
        onTransform(
          id,
          drag.mode === "rotate"
            ? {
                x,
                y,
                scale,
                rotation: getDraggedRotation(drag.item, drag.from, to, isSnapping ? rotationStep : 1),
              }
            : { x, y, rotation, scale: getDraggedScale(drag.item, drag.from, to) },
        );
      },
      onPointerUp: endHandleDrag,
      onPointerCancel: endHandleDrag,
      onLostPointerCapture: endHandleDrag,
    };
  }

  /** Puts the item back as it was. */
  function cancelHandleDrag() {
    if (!handleDrag.current) return;

    const { id, x, y, rotation = 0, scale = 1 } = handleDrag.current.item;
    handleDrag.current = null;
    onTransform(id, { x, y, rotation, scale });
    onTransformEnd();
  }

  return { getHandleProps, cancelHandleDrag };
}

export type GetHandleProps = ReturnType<typeof useTransformHandles>["getHandleProps"];
