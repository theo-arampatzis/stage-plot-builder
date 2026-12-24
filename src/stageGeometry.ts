import { equipment, type StageItem } from "./equipment";

export type StagePosition = { x: number; y: number };

/** The parts of an item that decide how much space it takes. */
export type ItemShape = Pick<StageItem, "kind" | "rotation" | "labelHidden">;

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

/** Edges of the artwork after rotation, measured from the item's position. */
export function getItemBox({ kind, rotation = 0 }: ItemShape) {
  const { box } = equipment[kind];
  if (rotation === 0) return box;

  const angle = (rotation * Math.PI) / 180;
  const corners = [box.left, box.right].flatMap((x) =>
    [box.top, box.bottom].map((y) => ({
      x: x * Math.cos(angle) - y * Math.sin(angle),
      y: x * Math.sin(angle) + y * Math.cos(angle),
    })),
  );
  const xs = corners.map(({ x }) => x);
  const ys = corners.map(({ y }) => y);

  return {
    left: Math.min(...xs),
    top: Math.min(...ys),
    right: Math.max(...xs),
    bottom: Math.max(...ys),
  };
}

/** Edges of an item on the stage, including the space for a visible label. */
function getItemEdges(item: ItemShape, { x, y }: StagePosition) {
  const { left, top, right, bottom } = getItemBox(item);
  return {
    left: x + left,
    top: y + top,
    right: x + right,
    bottom: y + bottom + (item.labelHidden ? 0 : labelOffset + labelDescent),
  };
}

// Keeps the whole artwork on the stage, with room for the label below it.
export function clampToStage(item: ItemShape, { x, y }: StagePosition): StagePosition {
  const edges = getItemEdges(item, { x: 0, y: 0 });
  const maxX = stageBounds.x + stageBounds.width - edges.right;
  const maxY = stageBounds.y + stageBounds.height - edges.bottom;

  return {
    x: Math.min(maxX, Math.max(stageBounds.x - edges.left, x)),
    y: Math.min(maxY, Math.max(stageBounds.y - edges.top, y)),
  };
}

export function getEquipmentPosition(
  item: ItemShape,
  pointer: StagePosition,
  offset: StagePosition,
) {
  const position = { x: pointer.x + offset.x, y: pointer.y + offset.y };
  return isInsideStage(pointer) ? clampToStage(item, position) : position;
}

const placementStep = 20;

const stageCenter = {
  x: stageBounds.x + stageBounds.width / 2,
  y: stageBounds.y + stageBounds.height / 2,
};

/** Finds the free spot closest to a point, or uses the point itself if the stage is full. */
export function findOpenPosition(
  item: ItemShape,
  items: StageItem[],
  near: StagePosition = stageCenter,
): StagePosition {
  const taken = items.map((other) => getItemEdges(other, other));
  let best: StagePosition | null = null;
  let bestDistance = Infinity;

  const columns = Math.ceil(stageBounds.width / placementStep);
  const rows = Math.ceil(stageBounds.height / placementStep);

  for (let column = -columns; column <= columns; column++) {
    for (let row = -rows; row <= rows; row++) {
      const position = clampToStage(item, {
        x: near.x + column * placementStep,
        y: near.y + row * placementStep,
      });
      const distance = Math.hypot(position.x - near.x, position.y - near.y);
      if (distance >= bestDistance) continue;

      const edges = getItemEdges(item, position);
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

  return best ?? clampToStage(item, near);
}
