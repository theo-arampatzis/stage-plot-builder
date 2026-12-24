import type { StageItem } from "./equipment";
import { clampToStage, findOpenPosition, type StagePosition } from "./stageGeometry";

export const rotationStep = 15;
const duplicateOffset = 20;

// These return the same item when nothing changes, so the history doesn't gain an empty step.
function updateItem(items: StageItem[], id: string, update: (item: StageItem) => StageItem) {
  return items.map((item) => (item.id === id ? update(item) : item));
}

function placeItem(item: StageItem, position: StagePosition): StageItem {
  const { x, y } = clampToStage(item, position);
  return x === item.x && y === item.y ? item : { ...item, x, y };
}

export function moveItem(items: StageItem[], id: string, position: StagePosition) {
  return updateItem(items, id, (item) => placeItem(item, position));
}

export function nudgeItem(items: StageItem[], id: string, dx: number, dy: number) {
  return updateItem(items, id, (item) => placeItem(item, { x: item.x + dx, y: item.y + dy }));
}

export function rotateItem(items: StageItem[], id: string, degrees: number) {
  return updateItem(items, id, (item) => {
    const rotation = ((((item.rotation ?? 0) + degrees) % 360) + 360) % 360;
    return placeItem({ ...item, rotation }, item);
  });
}

export function toggleItemLabel(items: StageItem[], id: string) {
  return updateItem(items, id, (item) =>
    placeItem({ ...item, labelHidden: !item.labelHidden }, item),
  );
}

export function removeItem(items: StageItem[], id: string) {
  return items.filter((item) => item.id !== id);
}

/** Adds a copy on top, in the free spot closest to the original. */
export function duplicateItem(items: StageItem[], id: string, newId: string) {
  const original = items.find((item) => item.id === id);
  if (!original) return items;

  let position = findOpenPosition(original, items, original);
  if (position.x === original.x && position.y === original.y) {
    // The stage is full. Shift the copy towards the middle so it doesn't hide the original.
    const middle = findOpenPosition(original, []);
    position = {
      x: original.x + (original.x > middle.x ? -duplicateOffset : duplicateOffset),
      y: original.y + (original.y > middle.y ? -duplicateOffset : duplicateOffset),
    };
  }

  return [...items, placeItem({ ...original, id: newId }, position)];
}

/** Later items are drawn on top of earlier ones. */
export function reorderItem(items: StageItem[], id: string, place: "front" | "back") {
  const item = items.find((item) => item.id === id);
  if (!item) return items;

  const others = removeItem(items, id);
  return place === "front" ? [...others, item] : [item, ...others];
}
