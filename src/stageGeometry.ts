import { equipmentLayout, type EquipmentKind } from "./equipment";

export type StagePosition = { x: number; y: number };

export const stageBounds = { x: 20, y: 20, width: 560, height: 320 };

// Room for letters such as "g" that hang below the label's baseline.
const labelDescent = 4;

export function getSvgPosition(
  screenMatrix: DOMMatrix,
  clientX: number,
  clientY: number,
): StagePosition | null {
  const { x, y } = new DOMPoint(clientX, clientY).matrixTransform(
    screenMatrix.inverse(),
  );

  return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
}

export function isInsideStage({ x, y }: StagePosition) {
  return (
    x >= stageBounds.x &&
    x <= stageBounds.x + stageBounds.width &&
    y >= stageBounds.y &&
    y <= stageBounds.y + stageBounds.height
  );
}

// Keeps the whole icon on the stage, with room for the label below it.
export function clampToStage(kind: EquipmentKind, { x, y }: StagePosition): StagePosition {
  const { halfWidth, top, labelY } = equipmentLayout[kind];
  const right = stageBounds.x + stageBounds.width - halfWidth;
  const bottom = stageBounds.y + stageBounds.height - labelY - labelDescent;

  return {
    x: Math.min(right, Math.max(stageBounds.x + halfWidth, x)),
    y: Math.min(bottom, Math.max(stageBounds.y + top, y)),
  };
}

export function getEquipmentPosition(
  kind: EquipmentKind,
  pointer: StagePosition,
  offset: StagePosition,
) {
  const position = { x: pointer.x + offset.x, y: pointer.y + offset.y };
  return isInsideStage(pointer) ? clampToStage(kind, position) : position;
}
