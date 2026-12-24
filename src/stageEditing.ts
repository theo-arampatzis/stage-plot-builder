import { addItemChannels, copyItemChannels } from "./channels";
import type { StageItem } from "./equipment";
import {
  clampToStage,
  doItemsOverlap,
  findOpenPosition,
  snapStep,
  type StagePosition,
} from "./stageGeometry";
import type { StagePlot, StageSize } from "./stagePlot";

export const rotationStep = 15;
export const scaleLimits = { min: 0.5, max: 2 };
export const scaleStep = 0.1;
const scalePrecision = 0.05;

/** What dragging the handles of an item can change. */
export type ItemTransform = StagePosition & { rotation: number; scale: number };

function updateItem(
  plot: StagePlot,
  id: string,
  getChanges: (item: StageItem) => Partial<StageItem>,
): StagePlot {
  return {
    ...plot,
    items: plot.items.map((item) => {
      if (item.id !== id) return item;

      const changed = { ...item, ...getChanges(item) };
      Object.assign(changed, clampToStage(changed, changed, plot.stage));
      // Returning the same item keeps empty steps out of the history.
      const keys = Object.keys(changed) as (keyof StageItem)[];
      return keys.every((key) => changed[key] === item[key]) ? item : changed;
    }),
  };
}

function normalizeRotation(degrees: number) {
  return ((degrees % 360) + 360) % 360;
}

function limitScale(scale: number) {
  const limited = Math.min(scaleLimits.max, Math.max(scaleLimits.min, scale));
  return Number((Math.round(limited / scalePrecision) * scalePrecision).toFixed(2));
}

export function moveItem(plot: StagePlot, id: string, { x, y }: StagePosition) {
  return updateItem(plot, id, () => ({ x, y }));
}

export function nudgeItem(plot: StagePlot, id: string, dx: number, dy: number) {
  return updateItem(plot, id, ({ x, y }) => ({ x: x + dx, y: y + dy }));
}

export function rotateItem(plot: StagePlot, id: string, degrees: number) {
  return updateItem(plot, id, ({ rotation = 0 }) => ({
    rotation: normalizeRotation(rotation + degrees),
  }));
}

export function resizeItem(plot: StagePlot, id: string, change: number) {
  return updateItem(plot, id, ({ scale = 1 }) => ({ scale: limitScale(scale + change) }));
}

export function resetItemSize(plot: StagePlot, id: string) {
  return updateItem(plot, id, ({ scale = 1 }) => (scale === 1 ? {} : { scale: 1 }));
}

export function transformItem(plot: StagePlot, id: string, transform: ItemTransform) {
  return updateItem(plot, id, () => transform);
}

export function toggleItemLabel(plot: StagePlot, id: string) {
  return updateItem(plot, id, ({ labelHidden }) => ({ labelHidden: !labelHidden }));
}

/** The angle after dragging the turning handle from one point to another. */
export function getDraggedRotation(
  item: StageItem,
  from: StagePosition,
  to: StagePosition,
  step: number,
) {
  const angleTo = ({ x, y }: StagePosition) =>
    (Math.atan2(y - item.y, x - item.x) * 180) / Math.PI;
  const rotation = (item.rotation ?? 0) + angleTo(to) - angleTo(from);

  return normalizeRotation(Math.round(rotation / step) * step);
}

/** The size after dragging the corner handle from one point to another. */
export function getDraggedScale(item: StageItem, from: StagePosition, to: StagePosition) {
  const distance = ({ x, y }: StagePosition) => Math.hypot(x - item.x, y - item.y);
  return limitScale(((item.scale ?? 1) * distance(to)) / distance(from));
}

export function addItem(plot: StagePlot, item: StageItem): StagePlot {
  const items = [...plot.items, item];
  return { ...plot, items, channels: addItemChannels(plot.channels, item, items) };
}

export function removeItem(plot: StagePlot, id: string): StagePlot {
  return {
    ...plot,
    items: plot.items.filter((item) => item.id !== id),
    channels: plot.channels.filter(({ itemId }) => itemId !== id),
  };
}

/** Adds a copy on top, in the free spot closest to the original. */
export function duplicateItem(plot: StagePlot, id: string, newId: string): StagePlot {
  const { stage, items } = plot;
  const original = items.find((item) => item.id === id);
  if (!original) return plot;

  let position = findOpenPosition(original, plot, original);
  if (position.x === original.x && position.y === original.y) {
    // The stage is full. Shift the copy towards the middle so it doesn't hide the original.
    position = clampToStage(
      original,
      {
        x: original.x + (original.x > stage.width / 2 ? -snapStep : snapStep),
        y: original.y + (original.y > stage.height / 2 ? -snapStep : snapStep),
      },
      stage,
    );
  }

  const copy = { ...original, ...position, id: newId };
  const newItems = [...items, copy];
  return {
    ...plot,
    items: newItems,
    channels: copyItemChannels(plot.channels, id, copy, newItems),
  };
}

/** Later items are drawn on top of earlier ones. */
export function reorderItem(plot: StagePlot, id: string, place: "front" | "back"): StagePlot {
  const item = plot.items.find((item) => item.id === id);
  if (!item) return plot;

  const others = plot.items.filter((other) => other !== item);
  return { ...plot, items: place === "front" ? [...others, item] : [item, ...others] };
}

/** Whether another item covers this one, and whether this one covers another. */
export function getOverlaps({ stage, items }: StagePlot, item: StageItem) {
  const index = items.indexOf(item);
  return {
    above: items.slice(index + 1).some((other) => doItemsOverlap(item, other, stage)),
    below: items.slice(0, index).some((other) => doItemsOverlap(item, other, stage)),
  };
}

/** Changes the stage size, keeping the layout in the middle and every item on the stage. */
export function resizeStage(plot: StagePlot, size: StageSize): StagePlot {
  const { stage, items } = plot;
  const dx = (size.width - stage.width) / 2;
  const dy = (size.height - stage.height) / 2;

  return {
    ...plot,
    stage: size,
    items: items.map((item) => ({
      ...item,
      ...clampToStage(item, { x: item.x + dx, y: item.y + dy }, size),
    })),
  };
}
