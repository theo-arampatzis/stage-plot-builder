import { addItemChannels, copyItemChannels } from "./channels";
import type { StageItem } from "./equipment";
import type { CharacterId } from "./equipment-art/characters";
import { defaultItemSize, type ItemSize } from "./itemSize";
import {
  clampToStage,
  doItemsOverlap,
  findOpenShift,
  limitShift,
  snapStep,
  type StagePosition,
} from "./stageGeometry";
import { audienceSides, type AudienceSide, type StagePlot, type StageSize } from "./stagePlot";

export const rotationStep = 15;

/** What turning an item by hand can change. Next to an edge, it also moves to stay on the stage. */
export type ItemTurn = StagePosition & { rotation: number };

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

/** Moves items together, so they keep their distances. */
export function moveItems(plot: StagePlot, ids: string[], shift: StagePosition): StagePlot {
  const moved = plot.items.filter(({ id }) => ids.includes(id));
  if (moved.length === 0) return plot;

  const { x, y } = limitShift(moved, shift, plot.stage);
  // Without the tiny errors of adding decimals.
  const round = (value: number) => Number(value.toFixed(3));
  return moved.reduce(
    (plot, { id }) => updateItem(plot, id, (item) => ({ x: round(item.x + x), y: round(item.y + y) })),
    plot,
  );
}

export function rotateItem(plot: StagePlot, id: string, degrees: number) {
  return updateItem(plot, id, ({ rotation = 0 }) => ({
    rotation: normalizeRotation(rotation + degrees),
  }));
}

export function turnItem(plot: StagePlot, id: string, turn: ItemTurn) {
  return updateItem(plot, id, () => turn);
}

export function toggleItemLabel(plot: StagePlot, id: string) {
  return updateItem(plot, id, ({ labelHidden }) => ({ labelHidden: !labelHidden }));
}

export function changeCharacter(plot: StagePlot, id: string, character: CharacterId) {
  return updateItem(plot, id, () => ({ character }));
}

export function resizeItem(plot: StagePlot, id: string, size: ItemSize) {
  return updateItem(plot, id, ({ size: { width, depth } = defaultItemSize }) =>
    size.width === width && size.depth === depth ? {} : { size },
  );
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

export function addItem(plot: StagePlot, item: StageItem): StagePlot {
  const items = [...plot.items, item];
  return { ...plot, items, channels: addItemChannels(plot.channels, item, items) };
}

export function removeItems(plot: StagePlot, ids: string[]): StagePlot {
  return {
    ...plot,
    items: plot.items.filter(({ id }) => !ids.includes(id)),
    channels: plot.channels.filter(({ itemId }) => itemId === undefined || !ids.includes(itemId)),
  };
}

/** Adds copies on top, in the closest free space. `newIds` has the copy's id for every original. */
export function duplicateItems(plot: StagePlot, newIds: Map<string, string>): StagePlot {
  const { stage, items } = plot;
  const originals = items.filter(({ id }) => newIds.has(id));
  if (originals.length === 0) return plot;

  // On a full stage, copies move a little towards the middle so they don't hide the originals.
  const [{ x, y }] = originals;
  const shift =
    findOpenShift(originals, plot) ??
    limitShift(
      originals,
      { x: x > stage.width / 2 ? -snapStep : snapStep, y: y > stage.height / 2 ? -snapStep : snapStep },
      stage,
    );

  return originals.reduce((plot, original) => {
    const copy = {
      ...original,
      id: newIds.get(original.id)!,
      x: original.x + shift.x,
      y: original.y + shift.y,
    };
    const items = [...plot.items, copy];
    return { ...plot, items, channels: copyItemChannels(plot.channels, original.id, copy, items) };
  }, plot);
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

/** Adds an audience on one more side of the stage, or removes it. */
export function toggleAudience(plot: StagePlot, side: AudienceSide): StagePlot {
  const { audience = [], ...rest } = plot;
  const sides = audienceSides.filter((other) => audience.includes(other) !== (other === side));
  return { ...rest, ...(sides.length > 0 && { audience: sides }) };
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
