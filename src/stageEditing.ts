import { addItemChannels, copyItemChannels } from "./channels";
import type { StageItem } from "./equipment";
import type { CharacterId } from "./equipment-art/characters";
import { defaultItemSize, type ItemSize } from "./itemSize";
import {
  clampToStage,
  doItemsOverlap,
  findOpenShift,
  getMiddle,
  limitShift,
  snapStep,
  type StagePosition,
} from "./stageGeometry";
import { audienceSides, type AudienceSide, type StagePlot, type StageSize } from "./stagePlot";

export const rotationStep = 15;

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

/** Leaves out the tiny errors of calculating with decimals. */
function roundPosition(value: number) {
  return Number(value.toFixed(3));
}

/** Moves items together, so they keep their distances. */
export function moveItems(plot: StagePlot, ids: string[], shift: StagePosition): StagePlot {
  const moved = plot.items.filter(({ id }) => ids.includes(id));
  if (moved.length === 0) return plot;

  const { x, y } = limitShift(moved, shift, plot.stage);
  return moved.reduce(
    (plot, { id }) => updateItem(plot, id, (item) => ({
        x: roundPosition(item.x + x),
        y: roundPosition(item.y + y),
      })),
    plot,
  );
}

export function rotateItem(plot: StagePlot, id: string, degrees: number) {
  return updateItem(plot, id, ({ rotation = 0 }) => ({
    rotation: normalizeRotation(rotation + degrees),
  }));
}

export function toggleItemLabel(plot: StagePlot, id: string) {
  return updateItem(plot, id, ({ labelHidden }) => ({ labelHidden: !labelHidden }));
}

/**
 * Turns items together around the middle of their positions, which stays the same however often
 * they turn. Returns the same plot when the stage has no room for them.
 */
export function rotateItems(plot: StagePlot, ids: string[], degrees: number) {
  return turnItems(plot, plot.items.filter(({ id }) => ids.includes(id)), degrees);
}

/** Like `rotateItems`, but starts from how the items were before, such as when a drag started. */
export function turnItems(plot: StagePlot, group: StageItem[], degrees: number): StagePlot {
  const { stage } = plot;
  const replaceItems = (changed: StageItem[]) => ({
    ...plot,
    items: plot.items.map((item) => changed.find(({ id }) => id === item.id) ?? item),
  });
  if (group.length === 0) return plot;
  if (degrees === 0) return replaceItems(group);
  if (group.length === 1) return rotateItem(replaceItems(group), group[0].id, degrees);

  const { x: middleX, y: middleY } = getMiddle(group);
  const angle = (degrees * Math.PI) / 180;
  const turned = group.map((item) => {
    const dx = item.x - middleX;
    const dy = item.y - middleY;
    return {
      ...item,
      x: middleX + dx * Math.cos(angle) - dy * Math.sin(angle),
      y: middleY + dx * Math.sin(angle) + dy * Math.cos(angle),
      rotation: normalizeRotation((item.rotation ?? 0) + degrees),
    };
  });

  // Next to an edge, the whole group moves inwards.
  const shift = limitShift(turned, { x: 0, y: 0 }, stage);
  const placed = turned.map((item) => ({
    ...item,
    x: roundPosition(item.x + shift.x),
    y: roundPosition(item.y + shift.y),
  }));
  const fits = placed.every((item) => {
    const { x, y } = clampToStage(item, item, stage);
    return Math.hypot(x - item.x, y - item.y) < 0.01;
  });
  if (!fits) return plot;

  return replaceItems(placed);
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
  item: StagePosition & { rotation?: number },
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
