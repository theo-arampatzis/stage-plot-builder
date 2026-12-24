import {
  equipmentKinds,
  initialStageItems,
  type EquipmentKind,
  type StageItem,
} from "./equipment";
import { clampToStage, isInsideStage, stageBounds } from "./stageGeometry";

const storageKey = "stage-plot-builder:items:v2";
const storageKeyV1 = "stage-plot-builder:items:v1";

// Version 1 used an abstract 560 × 320 stage, offset by 20, and four kinds of equipment.
const stageBoundsV1 = { x: 20, y: 20, width: 560, height: 320 };
const kindsV1: Record<string, EquipmentKind> = {
  mic: "vocal-mic",
  monitor: "floor-monitor",
  amp: "guitar-amp",
  drums: "drum-kit",
};

function isStageItem(value: unknown): value is StageItem {
  if (typeof value !== "object" || value === null) return false;

  const { id, kind, x, y, label, rotation, labelHidden } = value as Record<string, unknown>;
  return (
    typeof id === "string" &&
    equipmentKinds.some((equipmentKind) => equipmentKind === kind) &&
    typeof x === "number" &&
    typeof y === "number" &&
    isInsideStage({ x, y }) &&
    typeof label === "string" &&
    (rotation === undefined || typeof rotation === "number") &&
    (labelHidden === undefined || typeof labelHidden === "boolean")
  );
}

function convertFromV1(value: unknown): unknown {
  if (typeof value !== "object" || value === null) return null;

  const { kind, x, y, ...rest } = value as Record<string, unknown>;
  if (typeof kind !== "string" || typeof x !== "number" || typeof y !== "number") return null;

  return {
    ...rest,
    kind: Object.hasOwn(kindsV1, kind) ? kindsV1[kind] : null,
    x: ((x - stageBoundsV1.x) / stageBoundsV1.width) * stageBounds.width,
    y: ((y - stageBoundsV1.y) / stageBoundsV1.height) * stageBounds.height,
  };
}

function readSavedItems(): unknown {
  const saved = localStorage.getItem(storageKey);
  if (saved !== null) return JSON.parse(saved);

  const savedV1: unknown = JSON.parse(localStorage.getItem(storageKeyV1) ?? "null");
  return Array.isArray(savedV1) ? savedV1.map(convertFromV1) : null;
}

export function loadStageItems(): StageItem[] {
  try {
    const saved = readSavedItems();
    if (Array.isArray(saved) && saved.every(isStageItem)) {
      return saved.map((item) => ({ ...item, ...clampToStage(item, item) }));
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

    localStorage.removeItem(storageKeyV1);
  } catch {
    // The editor still works when storage is blocked or full.
  }
}
