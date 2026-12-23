export type StagePosition = { x: number; y: number };

export const stageBounds = { x: 20, y: 20, width: 560, height: 320 };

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

export function getEquipmentPosition(pointer: StagePosition, offset: StagePosition) {
  const x = pointer.x + offset.x;
  const y = pointer.y + offset.y;

  if (!isInsideStage(pointer)) return { x, y };

  return {
    x: Math.min(stageBounds.x + stageBounds.width, Math.max(stageBounds.x, x)),
    y: Math.min(stageBounds.y + stageBounds.height, Math.max(stageBounds.y, y)),
  };
}
