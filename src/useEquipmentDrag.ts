import { useRef, useState, type MouseEvent, type PointerEvent, type RefObject } from "react";
import type { EquipmentKind, StageItem } from "./equipment";
import {
  getEquipmentPosition,
  getSvgPosition,
  isInsideStage,
  type ItemShape,
  type StagePosition,
} from "./stageGeometry";
import type { StageSize } from "./stagePlot";
import { usePointerRelease } from "./usePointerRelease";

// Palette equipment only has a kind, and a character for people; equipment already on the stage is a full item.
type DraggedEquipment = (ItemShape & Pick<StageItem, "character">) | StageItem;

type EquipmentPointerDrag = {
  pointerId: number;
  equipment: DraggedEquipment;
  offset: StagePosition;
  startX: number;
  startY: number;
  moved: boolean;
};

export type DragPreviewState = StagePosition & {
  equipment: DraggedEquipment;
  scale: number;
};

type EquipmentDragOptions = {
  stage: RefObject<SVGSVGElement | null>;
  stageSize: StageSize;
  isSnapping: boolean;
  onSelect: (id: string) => void;
  onAdd: (kind: EquipmentKind, position: StagePosition) => void;
  onMove: (id: string, position: StagePosition) => void;
  onRemove: (id: string) => void;
};

const dragThreshold = 5;

export function useEquipmentDrag({
  stage,
  stageSize,
  isSnapping,
  onSelect,
  onAdd,
  onMove,
  onRemove,
}: EquipmentDragOptions) {
  const [dragPreview, setDragPreview] = useState<DragPreviewState | null>(null);
  const equipmentPointer = useRef<EquipmentPointerDrag | null>(null);
  const suppressPointerClick = useRef(false);

  function startEquipmentPointer(
    event: PointerEvent,
    equipment: DraggedEquipment,
  ) {
    if (!event.isPrimary || event.button !== 0 || equipmentPointer.current) return;

    let offset = { x: 0, y: 0 };
    if ("id" in equipment) {
      const screenMatrix = stage.current?.getScreenCTM();
      if (!screenMatrix) return;

      const point = getSvgPosition(screenMatrix, event.clientX, event.clientY);
      if (!point) return;

      offset = { x: equipment.x - point.x, y: equipment.y - point.y };
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    suppressPointerClick.current = false;
    equipmentPointer.current = {
      pointerId: event.pointerId,
      equipment,
      offset,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };
  }

  // When zoomed in, the stage continues behind the panel and the bars.
  function isOverStage({ clientX, clientY }: PointerEvent, point: StagePosition) {
    const box = stage.current?.getBoundingClientRect();
    return (
      box !== undefined &&
      clientX >= box.left &&
      clientX <= box.right &&
      clientY >= box.top &&
      clientY <= box.bottom &&
      isInsideStage(point, stageSize)
    );
  }

  function getDropPosition(
    event: PointerEvent,
    point: StagePosition,
    { equipment, offset }: EquipmentPointerDrag,
  ) {
    return isOverStage(event, point)
      ? getEquipmentPosition(equipment, point, offset, stageSize, isSnapping)
      : { x: point.x + offset.x, y: point.y + offset.y };
  }

  function moveEquipmentPointer(event: PointerEvent) {
    const gesture = equipmentPointer.current;
    if (gesture?.pointerId !== event.pointerId) return;

    const distance = Math.hypot(
      event.clientX - gesture.startX,
      event.clientY - gesture.startY,
    );
    if (!gesture.moved && distance < dragThreshold) return;

    gesture.moved = true;
    const screenMatrix = stage.current?.getScreenCTM();
    if (!screenMatrix) return;

    const point = getSvgPosition(screenMatrix, event.clientX, event.clientY);
    if (!point) return;

    const position = getDropPosition(event, point, gesture);
    const { x, y } = new DOMPoint(position.x, position.y).matrixTransform(screenMatrix);
    setDragPreview({
      x,
      y,
      scale: Math.hypot(screenMatrix.a, screenMatrix.b),
      equipment: gesture.equipment,
    });
  }

  function finishEquipmentPointer(event: PointerEvent) {
    const gesture = equipmentPointer.current;
    if (gesture?.pointerId !== event.pointerId) return;

    equipmentPointer.current = null;
    setDragPreview(null);
    const releaseTarget = document.elementFromPoint(event.clientX, event.clientY);
    suppressPointerClick.current =
      gesture.moved || !event.currentTarget.contains(releaseTarget);
    if (!gesture.moved) {
      // Right after a swipe, browsers send no click for a tap.
      if ("id" in gesture.equipment && !suppressPointerClick.current) {
        onSelect(gesture.equipment.id);
      }
      return;
    }

    const screenMatrix = stage.current?.getScreenCTM();
    if (!screenMatrix) return;

    const point = getSvgPosition(screenMatrix, event.clientX, event.clientY);
    if (!point) return;

    const { equipment } = gesture;
    const inside = isOverStage(event, point);
    const position = getDropPosition(event, point, gesture);
    if ("id" in equipment) {
      if (inside) onMove(equipment.id, position);
      else onRemove(equipment.id);
    } else if (inside) {
      onAdd(equipment.kind, position);
    }
  }

  function cancelEquipmentPointer(event: { pointerId: number }) {
    if (equipmentPointer.current?.pointerId !== event.pointerId) return;

    suppressPointerClick.current = equipmentPointer.current.moved;
    equipmentPointer.current = null;
    setDragPreview(null);
  }

  function cancelEquipmentDrag() {
    suppressPointerClick.current = true;
    equipmentPointer.current = null;
    setDragPreview(null);
  }

  function isEquipmentClick(event: MouseEvent) {
    const activate = event.detail === 0 || !suppressPointerClick.current;
    suppressPointerClick.current = false;
    return activate;
  }

  // After the handlers below, so it only finds drags that they missed.
  usePointerRelease(cancelEquipmentPointer);

  const equipmentPointerHandlers = {
    onPointerMove: moveEquipmentPointer,
    onPointerUp: finishEquipmentPointer,
    onPointerCancel: cancelEquipmentPointer,
    onLostPointerCapture: cancelEquipmentPointer,
  };

  return {
    dragPreview,
    cancelEquipmentDrag,
    startEquipmentPointer,
    isEquipmentClick,
    equipmentPointerHandlers,
  };
}

export type EquipmentDrag = ReturnType<typeof useEquipmentDrag>;
