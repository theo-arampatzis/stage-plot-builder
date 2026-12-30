import { useRef, useState, type MouseEvent, type PointerEvent, type RefObject } from "react";
import type { EquipmentKind, StageItem } from "./equipment";
import type { CharacterId } from "./equipment-art/characters";
import {
  getEquipmentPosition,
  getSvgPosition,
  isInsideStage,
  limitShift,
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
  /** Everything that moves along, including the item itself. Empty for palette equipment. */
  group: StageItem[];
  /** Whether it started between the selected items, where a tap selects nothing. */
  isBetweenItems: boolean;
  offset: StagePosition;
  startX: number;
  startY: number;
  moved: boolean;
};

export type DragPreviewState = {
  /** Screen pixels per centimetre. */
  scale: number;
  parts: (StagePosition & { equipment: DraggedEquipment })[];
};

type EquipmentDragOptions = {
  stage: RefObject<SVGSVGElement | null>;
  stageSize: StageSize;
  /** They move together when one of them is dragged. */
  selectedItems: StageItem[];
  isSnapping: boolean;
  onSelect: (id: string, isAdding: boolean) => void;
  onAdd: (kind: EquipmentKind, character: CharacterId | undefined, position: StagePosition) => void;
  onMove: (ids: string[], shift: StagePosition) => void;
  onRemove: (ids: string[]) => void;
};

const dragThreshold = 5;

export function useEquipmentDrag({
  stage,
  stageSize,
  selectedItems,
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
    isBetweenItems = false,
  ) {
    if (!event.isPrimary || event.button !== 0 || equipmentPointer.current) return;

    let offset = { x: 0, y: 0 };
    let group: StageItem[] = [];
    if ("id" in equipment) {
      group = selectedItems.some(({ id }) => id === equipment.id) ? selectedItems : [equipment];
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
      group,
      isBetweenItems,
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

  /** How far the dragged items have moved, which isn't past the edge while the pointer is inside. */
  function getShift(event: PointerEvent, point: StagePosition, gesture: EquipmentPointerDrag) {
    const { equipment, group } = gesture;
    if (!("id" in equipment)) return { x: 0, y: 0 };

    const position = getDropPosition(event, point, gesture);
    const shift = { x: position.x - equipment.x, y: position.y - equipment.y };
    return isOverStage(event, point) ? limitShift(group, shift, stageSize) : shift;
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

    const toScreen = (equipment: DraggedEquipment, position: StagePosition) => {
      const { x, y } = new DOMPoint(position.x, position.y).matrixTransform(screenMatrix);
      return { equipment, x, y };
    };
    const shift = getShift(event, point, gesture);
    setDragPreview({
      scale: Math.hypot(screenMatrix.a, screenMatrix.b),
      parts:
        gesture.group.length > 0
          ? gesture.group.map((item) => toScreen(item, { x: item.x + shift.x, y: item.y + shift.y }))
          : [toScreen(gesture.equipment, getDropPosition(event, point, gesture))],
    });
  }

  function finishEquipmentPointer(event: PointerEvent) {
    const gesture = equipmentPointer.current;
    if (gesture?.pointerId !== event.pointerId) return;
    // Without a position, it can't be told from a drop beside the stage, which removes the items.
    if (!Number.isFinite(event.clientX) || !Number.isFinite(event.clientY)) {
      cancelEquipmentPointer(event);
      return;
    }

    equipmentPointer.current = null;
    setDragPreview(null);
    const releaseTarget = document.elementFromPoint(event.clientX, event.clientY);
    suppressPointerClick.current =
      gesture.moved || !event.currentTarget.contains(releaseTarget);
    if (!gesture.moved) {
      // Right after a swipe, browsers send no click for a tap.
      if (
        "id" in gesture.equipment &&
        !gesture.isBetweenItems &&
        !suppressPointerClick.current
      ) {
        onSelect(gesture.equipment.id, event.shiftKey);
        // The click that usually follows would undo a tap that adds an item.
        suppressPointerClick.current = true;
      }
      return;
    }

    const screenMatrix = stage.current?.getScreenCTM();
    if (!screenMatrix) return;

    const point = getSvgPosition(screenMatrix, event.clientX, event.clientY);
    if (!point) return;

    const { equipment, group } = gesture;
    const ids = group.map(({ id }) => id);
    const inside = isOverStage(event, point);
    if (ids.length > 0) {
      if (inside) onMove(ids, getShift(event, point, gesture));
      else onRemove(ids);
    } else if (inside) {
      onAdd(equipment.kind, equipment.character, getDropPosition(event, point, gesture));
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
