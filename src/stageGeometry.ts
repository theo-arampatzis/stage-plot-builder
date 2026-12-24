import { equipment, type StageItem } from "./equipment";
import type { StagePlot, StageSize } from "./stagePlot";

// One SVG unit is one centimetre. The stage's top-left corner is at 0, 0.

export type StagePosition = { x: number; y: number };

/** The parts of an item that decide how much space it takes. */
export type ItemShape = Pick<StageItem, "kind" | "rotation" | "scale" | "labelHidden">;

/** Grid lines are drawn at every step from the middle. Items also snap halfway between them. */
export const gridStep = 50;
export const snapStep = gridStep / 2;

/** Distance from the artwork's bottom edge to the label's baseline, on an 8 × 5 m stage. */
export const labelOffset = 22;
// Room for letters such as "g" that hang below the baseline.
const labelDescent = 5;

/** Makes the captions and margins grow with the stage, so they look the same size on the screen. */
export function getTextScale({ width, height }: StageSize) {
  return Math.max(width / 800, height / 500);
}

/** Labels grow more slowly on large stages, where there is more equipment to fit. */
export function getLabelScale(stage: StageSize) {
  const scale = getTextScale(stage);
  return scale > 1 ? Math.sqrt(scale) : scale;
}

// Width of the caption below an 8 × 5 m stage, with some space around it.
const captionWidth = 330;

/** The exported image: the stage with space around it for its border and caption. */
export function getStageViewBox(stage: StageSize) {
  const scale = getTextScale(stage);
  const width = Math.max(stage.width + 100 * scale, captionWidth * scale);
  return {
    x: (stage.width - width) / 2,
    y: -25 * scale,
    width,
    height: stage.height + 100 * scale,
  };
}

/** Whether the caption fills the width, so the stage's size goes on a second line. */
export function isNarrowStage(stage: StageSize) {
  return stage.width < 600 * getTextScale(stage);
}

/** The whole stage on the screen, with smaller margins than the image to show it larger. */
export function getScreenView(stage: StageSize) {
  const scale = getTextScale(stage);
  const width = Math.max(stage.width + 20 * scale, captionWidth * scale);
  return {
    x: (stage.width - width) / 2,
    y: -10 * scale,
    width,
    height: stage.height + (isNarrowStage(stage) ? 88 : 70) * scale,
  };
}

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

export function isInsideStage({ x, y }: StagePosition, stage: StageSize) {
  return x >= 0 && x <= stage.width && y >= 0 && y <= stage.height;
}

/** Edges of the artwork after resizing and rotation, measured from the item's position. */
export function getItemBox({ kind, rotation = 0, scale = 1 }: ItemShape) {
  const { box } = equipment[kind];
  const left = box.left * scale;
  const top = box.top * scale;
  const right = box.right * scale;
  const bottom = box.bottom * scale;
  if (rotation === 0) return { left, top, right, bottom };

  const angle = (rotation * Math.PI) / 180;
  const corners = [left, right].flatMap((x) =>
    [top, bottom].map((y) => ({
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
function getItemEdges(item: ItemShape, { x, y }: StagePosition, stage: StageSize) {
  const { left, top, right, bottom } = getItemBox(item);
  const labelSpace = item.labelHidden ? 0 : (labelOffset + labelDescent) * getLabelScale(stage);
  return { left: x + left, top: y + top, right: x + right, bottom: y + bottom + labelSpace };
}

type Edges = ReturnType<typeof getItemEdges>;

function areEdgesApart(a: Edges, b: Edges) {
  return a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom;
}

export function doItemsOverlap(a: StageItem, b: StageItem, stage: StageSize) {
  return !areEdgesApart(getItemEdges(a, a, stage), getItemEdges(b, b, stage));
}

export function clampAxis(value: number, min: number, max: number) {
  // Something larger than the stage goes in the middle.
  return min > max ? (min + max) / 2 : Math.min(max, Math.max(min, value));
}

// Keeps the whole artwork on the stage, with room for the label below it.
export function clampToStage(
  item: ItemShape,
  { x, y }: StagePosition,
  stage: StageSize,
): StagePosition {
  const edges = getItemEdges(item, { x: 0, y: 0 }, stage);

  return {
    x: clampAxis(x, 0 - edges.left, stage.width - edges.right),
    y: clampAxis(y, 0 - edges.top, stage.height - edges.bottom),
  };
}

export function snapToGrid({ x, y }: StagePosition, stage: StageSize): StagePosition {
  const snap = (value: number, middle: number) =>
    middle + Math.round((value - middle) / snapStep) * snapStep;

  return { x: snap(x, stage.width / 2), y: snap(y, stage.height / 2) };
}

export function getEquipmentPosition(
  item: ItemShape,
  pointer: StagePosition,
  offset: StagePosition,
  stage: StageSize,
  isSnapping: boolean,
) {
  const position = { x: pointer.x + offset.x, y: pointer.y + offset.y };
  // Dragging off the stage removes an item, so it follows the pointer there.
  if (!isInsideStage(pointer, stage)) return position;

  return clampToStage(item, isSnapping ? snapToGrid(position, stage) : position, stage);
}

/** Finds the free spot closest to a point, or uses the point itself if the stage is full. */
export function findOpenPosition(
  item: ItemShape,
  { stage, items }: StagePlot,
  near: StagePosition = { x: stage.width / 2, y: stage.height / 2 },
): StagePosition {
  const taken = items.map((other) => getItemEdges(other, other, stage));
  let best: StagePosition | null = null;
  let bestDistance = Infinity;

  const columns = Math.ceil(stage.width / snapStep);
  const rows = Math.ceil(stage.height / snapStep);

  for (let column = -columns; column <= columns; column++) {
    for (let row = -rows; row <= rows; row++) {
      const position = clampToStage(
        item,
        { x: near.x + column * snapStep, y: near.y + row * snapStep },
        stage,
      );
      const distance = Math.hypot(position.x - near.x, position.y - near.y);
      if (distance >= bestDistance) continue;

      const edges = getItemEdges(item, position, stage);
      if (taken.every((other) => areEdgesApart(edges, other))) {
        best = position;
        bestDistance = distance;
      }
    }
  }

  return best ?? clampToStage(item, near, stage);
}
