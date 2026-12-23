import { equipment, type EquipmentKind, type StageItem } from "./equipment";

export type StagePosition = { x: number; y: number };

/** The stage is 8 × 5 m. One SVG unit is one centimetre. */
export const stageBounds = { x: 0, y: 0, width: 800, height: 500 };

/** Space around the stage for its border and caption. */
export const stageViewBox = { x: -50, y: -25, width: 900, height: 600 };

/** Distance from the artwork's bottom edge to the label's baseline. */
export const labelOffset = 22;
// Room for letters such as "g" that hang below the baseline.
const labelDescent = 5;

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

/** Edges of an item on the stage, including the space for its label. */
function getItemEdges(kind: EquipmentKind, { x, y }: StagePosition) {
  const { left, top, right, bottom } = equipment[kind].box;
  return {
    left: x + left,
    top: y + top,
    right: x + right,
    bottom: y + bottom + labelOffset + labelDescent,
  };
}

// Keeps the whole artwork on the stage, with room for the label below it.
export function clampToStage(kind: EquipmentKind, { x, y }: StagePosition): StagePosition {
  const edges = getItemEdges(kind, { x: 0, y: 0 });
  const maxX = stageBounds.x + stageBounds.width - edges.right;
  const maxY = stageBounds.y + stageBounds.height - edges.bottom;

  return {
    x: Math.min(maxX, Math.max(stageBounds.x - edges.left, x)),
    y: Math.min(maxY, Math.max(stageBounds.y - edges.top, y)),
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

const placementStep = 20;

/** Finds the free spot closest to the middle of the stage, or the middle if it is full. */
export function findOpenPosition(kind: EquipmentKind, items: StageItem[]): StagePosition {
  const center = {
    x: stageBounds.x + stageBounds.width / 2,
    y: stageBounds.y + stageBounds.height / 2,
  };
  const taken = items.map((item) => getItemEdges(item.kind, item));
  let best: StagePosition | null = null;
  let bestDistance = Infinity;

  const columns = Math.ceil(center.x / placementStep);
  const rows = Math.ceil(center.y / placementStep);

  for (let column = -columns; column <= columns; column++) {
    for (let row = -rows; row <= rows; row++) {
      const position = clampToStage(kind, {
        x: center.x + column * placementStep,
        y: center.y + row * placementStep,
      });
      const distance = Math.hypot(position.x - center.x, position.y - center.y);
      if (distance >= bestDistance) continue;

      const edges = getItemEdges(kind, position);
      const isFree = taken.every(
        (other) =>
          edges.right <= other.left ||
          edges.left >= other.right ||
          edges.bottom <= other.top ||
          edges.top >= other.bottom,
      );
      if (isFree) {
        best = position;
        bestDistance = distance;
      }
    }
  }

  return best ?? clampToStage(kind, center);
}
