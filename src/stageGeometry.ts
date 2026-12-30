import { getArtBox, type StageItem } from "./equipment";
import type { AudienceSide, StagePlot, StageSize } from "./stagePlot";

// One SVG unit is one centimetre. The stage's top-left corner is at 0, 0.

export type StagePosition = { x: number; y: number };
export type StageArea = StagePosition & { width: number; height: number };

/** The parts of an item that decide how much space it takes. */
export type ItemShape = Pick<StageItem, "kind" | "size" | "rotation" | "labelHidden">;

/** Grid lines are drawn at every step from the middle. Items also snap halfway between them. */
export const gridStep = 50;
export const snapStep = gridStep / 2;

/** Distance from the artwork's bottom edge to the label's baseline, on an 8 × 5 m stage. */
export const labelOffset = 22;
/** The height of the letters, and the room for ones such as "g" that hang below the baseline. */
const labelRise = 13;
const labelDescent = 5;
/** Space between a label's ends and the edge of the stage. */
const labelMargin = 4;

/** Makes the captions and margins grow with the stage, so they look the same size on the screen. */
export function getTextScale({ width, height }: StageSize) {
  return Math.max(width / 800, height / 500);
}

/** Labels grow more slowly on large stages, where there is more equipment to fit. */
export function getLabelScale(stage: StageSize) {
  const scale = getTextScale(stage);
  return scale > 1 ? Math.sqrt(scale) : scale;
}

// Keeps the texts readable around a narrow stage. For an 8 × 5 m stage.
const minViewWidth = 330;

/** Whether the caption leaves no room beside it, so the stage's size goes on a second line. */
export function isNarrowStage(stage: StageSize) {
  return stage.width < 350 * getTextScale(stage);
}

/** Distance from the edge of an 8 × 5 m stage to the word "Audience" beside it or behind it. */
const audienceGap = 20;
const audienceSpace = 55;
const captionFontSize = 24;

type StageSurroundings = Pick<StagePlot, "stage" | "audience">;

/** The stage with some space around it, and more on the sides that have an audience. */
function getView(
  { stage, audience = [] }: StageSurroundings,
  margins: { side: number; back: number; front: number },
) {
  const scale = getTextScale(stage);
  const narrow = (minViewWidth * scale - stage.width) / 2;
  const getSpace = (side: AudienceSide, margin: number) =>
    Math.max(margin, audience.includes(side) ? audienceSpace : 0) * scale;
  const left = Math.max(getSpace("left", margins.side), narrow);
  const right = Math.max(getSpace("right", margins.side), narrow);
  const back = getSpace("back", margins.back);

  return {
    x: -left,
    y: -back,
    width: left + stage.width + right,
    height: back + stage.height + margins.front * scale,
  };
}

/** The exported image: the stage with space around it for its border and captions. */
export function getStageViewBox(plot: StageSurroundings) {
  // Keeps a caption at the back apart from the plot's name above it.
  const back = plot.audience?.includes("back") ? audienceSpace + 20 : 25;
  return getView(plot, { side: 50, back, front: isNarrowStage(plot.stage) ? 95 : 75 });
}

/** The whole stage on the screen, with smaller margins than the image to show it larger. */
export function getScreenView(plot: StageSurroundings) {
  return getView(plot, { side: 10, back: 10, front: isNarrowStage(plot.stage) ? 78 : 60 });
}

/** Where the word "Audience" goes on a side. Its baseline is always towards the stage. */
export function getAudienceCaption(side: AudienceSide, stage: StageSize) {
  const { width, height } = stage;
  const scale = getTextScale(stage);
  const gap = audienceGap * scale;
  const place = {
    left: { x: -gap, y: height / 2, rotation: -90, length: height },
    back: { x: width / 2, y: -gap, rotation: 0, length: width },
    right: { x: width + gap, y: height / 2, rotation: 90, length: height },
  }[side];
  // Smaller beside a shallow stage, so the word isn't longer than the side.
  return { ...place, fontSize: Math.min(captionFontSize * scale, place.length / 5) };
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

type Box = { left: number; top: number; right: number; bottom: number };

function turnPosition({ x, y }: StagePosition, degrees: number): StagePosition {
  const angle = (degrees * Math.PI) / 180;
  return {
    x: x * Math.cos(angle) - y * Math.sin(angle),
    y: x * Math.sin(angle) + y * Math.cos(angle),
  };
}

function turnBox({ left, top, right, bottom }: Box, degrees: number): Box {
  if (degrees === 0) return { left, top, right, bottom };

  const corners = [left, right].flatMap((x) =>
    [top, bottom].map((y) => turnPosition({ x, y }, degrees)),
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

/** Edges of the artwork after rotation, measured from the item's position. */
export function getItemBox(item: ItemShape) {
  return turnBox(getArtBox(item), item.rotation ?? 0);
}

/** Edges of an item on the stage, including the space for a visible label, which turns with it. */
function getItemEdges(item: ItemShape, { x, y }: StagePosition, stage: StageSize) {
  const box = getArtBox(item);
  const labelSpace = item.labelHidden ? 0 : (labelOffset + labelDescent) * getLabelScale(stage);
  const { left, top, right, bottom } = turnBox(
    { ...box, bottom: box.bottom + labelSpace },
    item.rotation ?? 0,
  );
  return { left: x + left, top: y + top, right: x + right, bottom: y + bottom };
}

/**
 * Where the middle of a label's baseline goes, and its angle. The label is under the item and
 * turns with it, but its text never stands on its head.
 */
export function getLabelPlace(item: ItemShape & StagePosition, width: number, stage: StageSize) {
  const { rotation = 0 } = item;
  const scale = getLabelScale(stage);
  const box = getArtBox(item);
  const offset = turnPosition(
    {
      x: (box.left + box.right) / 2,
      y: box.bottom + (labelOffset + (labelDescent - labelRise) / 2) * scale,
    },
    rotation,
  );
  const direction = turnPosition({ x: 1, y: 0 }, rotation);
  const halfWidth = width / 2 + labelMargin * scale;
  const halfHeight = ((labelRise + labelDescent) / 2) * scale;
  // How far the text reaches from its middle, across the stage and along its depth.
  const reachX = halfWidth * Math.abs(direction.x) + halfHeight * Math.abs(direction.y);
  const reachY = halfWidth * Math.abs(direction.y) + halfHeight * Math.abs(direction.x);
  const middle = { x: item.x + offset.x, y: item.y + offset.y };

  // A long label slides along the item to stay on the stage. Its ends never pass the item's.
  const maxSlide = Math.max(0, halfWidth - (box.right - box.left) / 2);
  const axes = [
    { at: middle.x, along: direction.x, reach: reachX, size: stage.width },
    { at: middle.y, along: direction.y, reach: reachY, size: stage.height },
  ].filter(({ along }) => Math.abs(along) > 0.01);
  // The axis that the text mostly follows comes last, so it decides when they disagree.
  axes.sort((a, b) => Math.abs(a.along) - Math.abs(b.along));
  const slide = axes.reduce((distance, { at, along, reach, size }) => {
    const inside = clampAxis(at + distance * along, reach, size - reach);
    return clampAxis((inside - at) / along, -maxSlide, maxSlide);
  }, 0);

  // In a corner, sliding isn't always enough.
  const x = clampAxis(middle.x + slide * direction.x, reachX, stage.width - reachX);
  const y = clampAxis(middle.y + slide * direction.y, reachY, stage.height - reachY);

  const angle = rotation > 90 && rotation < 270 ? rotation - 180 : rotation;
  const baseline = turnPosition({ x: 0, y: ((labelRise - labelDescent) / 2) * scale }, angle);
  return { x: x + baseline.x, y: y + baseline.y, rotation: angle };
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

/** The middle of the items' positions, which they turn around together. */
export function getMiddle(items: StagePosition[]): StagePosition {
  return {
    x: items.reduce((sum, { x }) => sum + x, 0) / items.length,
    y: items.reduce((sum, { y }) => sum + y, 0) / items.length,
  };
}

/** How far the items have turned together since `before`. */
function getSharedTurn(before: StageItem[], items: StageItem[]) {
  return (items[0].rotation ?? 0) - (before[0].rotation ?? 0);
}

/** Whether the same items have only been moved and turned together since `before`. */
export function isSameArrangement(before: StageItem[], items: StageItem[]) {
  const turn = getSharedTurn(before, items);
  const oldMiddle = getMiddle(before);
  const middle = getMiddle(items);
  return items.every((item, index) => {
    const old = before[index];
    const { x, y } = turnPosition({ x: old.x - oldMiddle.x, y: old.y - oldMiddle.y }, turn);
    return (
      ((item.rotation ?? 0) - (old.rotation ?? 0) - turn) % 360 === 0 &&
      item.size === old.size &&
      Math.hypot(item.x - middle.x - x, item.y - middle.y - y) < 0.5
    );
  });
}

/** The smallest angle that lines a frame up with all the items, or 0 if they differ. */
function getSharedTilt(items: StageItem[]) {
  const [tilt, ...others] = items.map(({ rotation = 0 }) => rotation % 90);
  if (others.some((other) => other !== tilt)) return 0;
  return tilt > 45 ? tilt - 90 : tilt;
}

/** The frame around several items. It has turned as far as they have since `before`. */
export function getGroupFrame(items: StageItem[], before = items) {
  const tilt = getSharedTilt(before);
  const middle = getMiddle(before);
  const edges = before.map((item) => {
    const { x, y } = turnPosition({ x: item.x - middle.x, y: item.y - middle.y }, -tilt);
    const box = getItemBox({ ...item, rotation: (item.rotation ?? 0) - tilt });
    return { left: x + box.left, top: y + box.top, right: x + box.right, bottom: y + box.bottom };
  });
  return {
    ...getMiddle(items),
    rotation: tilt + getSharedTurn(before, items),
    box: {
      left: Math.min(...edges.map(({ left }) => left)),
      top: Math.min(...edges.map(({ top }) => top)),
      right: Math.max(...edges.map(({ right }) => right)),
      bottom: Math.max(...edges.map(({ bottom }) => bottom)),
    },
  };
}

/** How far items can move together: less than asked when one of them reaches an edge. */
export function limitShift(
  items: StageItem[],
  { x, y }: StagePosition,
  stage: StageSize,
): StagePosition {
  const edges = items.map((item) => getItemEdges(item, item, stage));
  return {
    x: clampAxis(
      x,
      Math.max(...edges.map(({ left }) => -left)),
      Math.min(...edges.map(({ right }) => stage.width - right)),
    ),
    y: clampAxis(
      y,
      Math.max(...edges.map(({ top }) => -top)),
      Math.min(...edges.map(({ bottom }) => stage.height - bottom)),
    ),
  };
}

/** The items whose artwork is at least partly inside an area. */
export function getItemsInArea(items: StageItem[], area: StageArea) {
  return items.filter((item) => {
    const box = getItemBox(item);
    return (
      item.x + box.right > area.x &&
      item.x + box.left < area.x + area.width &&
      item.y + box.bottom > area.y &&
      item.y + box.top < area.y + area.height
    );
  });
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

/** The shortest way to move copies of some items together to free space, or null if there is none. */
export function findOpenShift(copied: StageItem[], { stage, items }: StagePlot) {
  const taken = items.map((item) => getItemEdges(item, item, stage));
  let best: StagePosition | null = null;
  let bestDistance = Infinity;

  const columns = Math.ceil(stage.width / snapStep);
  const rows = Math.ceil(stage.height / snapStep);

  for (let column = -columns; column <= columns; column++) {
    for (let row = -rows; row <= rows; row++) {
      const shift = limitShift(copied, { x: column * snapStep, y: row * snapStep }, stage);
      const distance = Math.hypot(shift.x, shift.y);
      if (distance >= bestDistance) continue;

      const isFree = copied.every((item) => {
        const edges = getItemEdges(item, { x: item.x + shift.x, y: item.y + shift.y }, stage);
        return taken.every((other) => areEdgesApart(edges, other));
      });
      if (isFree) {
        best = shift;
        bestDistance = distance;
      }
    }
  }

  return best;
}
