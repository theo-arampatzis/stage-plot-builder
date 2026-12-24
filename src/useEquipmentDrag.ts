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

// Palette equipment only has a kind; equipment already on the stage is a full item.
type DraggedEquipment = ItemShape | StageItem;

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
  onAdd: (kind: EquipmentKind, position: StagePosition) => void;
  onMove: (id: string, position: StagePosition) => void;
  onRemove: (id: string) => void;
};

const dragThreshold = 5;

export function useEquipmentDrag({
  stage,
  stageSize,
  isSnapping,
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

    const position = getEquipmentPosition(
      gesture.equipment,
      point,
      gesture.offset,
      stageSize,
      isSnapping,
    );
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
    if (!gesture.moved) return;

    const screenMatrix = stage.current?.getScreenCTM();
    if (!screenMatrix) return;

    const point = getSvgPosition(screenMatrix, event.clientX, event.clientY);
    if (!point) return;

    const { equipment, offset } = gesture;
    const inside = isInsideStage(point, stageSize);
    const position = getEquipmentPosition(equipment, point, offset, stageSize, isSnapping);
    if ("id" in equipment) {
      if (inside) onMove(equipment.id, position);
      else onRemove(equipment.id);
    } else if (inside) {
      onAdd(equipment.kind, position);
    }
  }

  function cancelEquipmentPointer(event: PointerEvent) {
    if (equipmentPointer.current?.pointerId !== event.pointerId) return;

    suppressPointerClick.current = equipmentPointer.current.moved;
    equipmentPointer.current = null;
    setDragPreview(null);
  }

  function isEquipmentClick(event: MouseEvent) {
    const activate = event.detail === 0 || !suppressPointerClick.current;
    suppressPointerClick.current = false;
    return activate;
  }

  const equipmentPointerHandlers = {
    onPointerMove: moveEquipmentPointer,
    onPointerUp: finishEquipmentPointer,
    onPointerCancel: cancelEquipmentPointer,
    onLostPointerCapture: cancelEquipmentPointer,
  };

  return { dragPreview, startEquipmentPointer, isEquipmentClick, equipmentPointerHandlers };
}

export type EquipmentDrag = ReturnType<typeof useEquipmentDrag>;
