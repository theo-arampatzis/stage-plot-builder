import { equipmentKinds, initialStageItems, type StageItem } from "./equipment";
import { clampToStage, isInsideStage } from "./stageGeometry";

const storageKey = "stage-plot-builder:items:v1";

function isStageItem(value: unknown): value is StageItem {
  if (typeof value !== "object" || value === null) return false;

  const { id, kind, x, y, label } = value as Record<string, unknown>;
  return (
    typeof id === "string" &&
    equipmentKinds.some((equipmentKind) => equipmentKind === kind) &&
    typeof x === "number" &&
    typeof y === "number" &&
    isInsideStage({ x, y }) &&
    typeof label === "string"
  );
}

export function loadStageItems(): StageItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    if (Array.isArray(saved) && saved.every(isStageItem)) {
      return saved.map((item) => ({ ...item, ...clampToStage(item.kind, item) }));
    }
  } catch {
    // Storage can be blocked or hold invalid JSON; fall back to the sample setup.
  }

  return initialStageItems;
}

export function saveStageItems(items: StageItem[]) {
  try {
    // An untouched sample isn't saved, so visitors always get the latest one.
    if (items === initialStageItems) localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, JSON.stringify(items));
  } catch {
    // The editor still works when storage is blocked or full.
  }
}
