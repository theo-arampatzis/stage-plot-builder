import {
  channelTextLimits,
  createChannels,
  type Channel,
  type ChannelText,
} from "./channels";
import { equipmentKinds, type EquipmentKind, type StageItem } from "./equipment";
import { scaleLimits } from "./stageEditing";
import { clampToStage } from "./stageGeometry";
import { samplePlot, stageSizeLimits, type StagePlot, type StageSize } from "./stagePlot";

const storageKey = "stage-plot-builder:plot:v3";
const gridStorageKey = "stage-plot-builder:grid";

// Version 2 saved a list of items on an 8 × 5 m stage.
const storageKeyV2 = "stage-plot-builder:items:v2";
const stageV2 = { width: 800, height: 500 };

// Version 1 used an abstract 560 × 320 stage, offset by 20, and four kinds of equipment.
const storageKeyV1 = "stage-plot-builder:items:v1";
const stageBoundsV1 = { x: 20, y: 20, width: 560, height: 320 };
const kindsV1: Record<string, EquipmentKind> = {
  mic: "vocal-mic",
  monitor: "floor-monitor",
  amp: "guitar-amp",
  drums: "drum-kit",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isBetween(value: unknown, { min, max }: { min: number; max: number }) {
  return typeof value === "number" && value >= min && value <= max;
}

function isStageSize(value: unknown): value is StageSize {
  return (
    isRecord(value) &&
    isBetween(value.width, stageSizeLimits.width) &&
    isBetween(value.height, stageSizeLimits.height)
  );
}

function isStageItem(value: unknown): value is StageItem {
  if (!isRecord(value)) return false;

  const { id, kind, x, y, label, rotation, scale, labelHidden } = value;
  return (
    typeof id === "string" &&
    equipmentKinds.some((equipmentKind) => equipmentKind === kind) &&
    Number.isFinite(x) &&
    Number.isFinite(y) &&
    typeof label === "string" &&
    (rotation === undefined || Number.isFinite(rotation)) &&
    (scale === undefined || isBetween(scale, scaleLimits)) &&
    (labelHidden === undefined || typeof labelHidden === "boolean")
  );
}

function isChannel(value: unknown): value is Channel {
  if (!isRecord(value)) return false;

  const isText = (field: ChannelText) => {
    const text = value[field];
    return typeof text === "string" && text.length <= channelTextLimits[field];
  };
  return (
    typeof value.id === "string" &&
    (value.itemId === undefined || typeof value.itemId === "string") &&
    (value.suffix === undefined || typeof value.suffix === "string") &&
    (value.name === undefined || isText("name")) &&
    isText("connection") &&
    isText("notes")
  );
}

/** Plots saved before there was a channel list get the usual channels for their items. */
function readChannels(value: unknown, items: StageItem[]) {
  const isValid =
    Array.isArray(value) &&
    value.every(isChannel) &&
    new Set(value.map(({ id }) => id)).size === value.length;
  if (!isValid) return createChannels(items);

  const itemIds = new Set(items.map(({ id }) => id));
  return value.filter(({ itemId }) => itemId === undefined || itemIds.has(itemId));
}

function convertFromV1(value: unknown): unknown {
  if (!isRecord(value)) return null;

  const { kind, x, y, ...rest } = value;
  if (typeof kind !== "string" || typeof x !== "number" || typeof y !== "number") return null;

  return {
    ...rest,
    kind: Object.hasOwn(kindsV1, kind) ? kindsV1[kind] : null,
    x: ((x - stageBoundsV1.x) / stageBoundsV1.width) * stageV2.width,
    y: ((y - stageBoundsV1.y) / stageBoundsV1.height) * stageV2.height,
  };
}

function readSavedPlot(): unknown {
  const saved = localStorage.getItem(storageKey);
  if (saved !== null) return JSON.parse(saved);

  const savedV2 = localStorage.getItem(storageKeyV2);
  if (savedV2 !== null) return { stage: stageV2, items: JSON.parse(savedV2) };

  const savedV1: unknown = JSON.parse(localStorage.getItem(storageKeyV1) ?? "null");
  return Array.isArray(savedV1) ? { stage: stageV2, items: savedV1.map(convertFromV1) } : null;
}

export function loadPlot(): StagePlot {
  try {
    const saved = readSavedPlot();
    if (isRecord(saved)) {
      const { name, stage, items, channels, channelsHidden } = saved;
      if (isStageSize(stage) && Array.isArray(items) && items.every(isStageItem)) {
        return {
          name: typeof name === "string" ? name : "",
          stage,
          items: items.map((item) => ({ ...item, ...clampToStage(item, item, stage) })),
          channels: readChannels(channels, items),
          ...(channelsHidden === true && { channelsHidden }),
        };
      }
    }
  } catch {
    // Storage can be blocked or hold invalid JSON; fall back to the sample setup.
  }

  return samplePlot;
}

export function savePlot(plot: StagePlot) {
  try {
    // An untouched sample isn't saved, so visitors always get the latest one.
    if (plot === samplePlot) localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, JSON.stringify(plot));

    localStorage.removeItem(storageKeyV2);
    localStorage.removeItem(storageKeyV1);
  } catch {
    // The editor still works when storage is blocked or full.
  }
}

export function loadGridSetting() {
  try {
    return localStorage.getItem(gridStorageKey) !== "off";
  } catch {
    return true;
  }
}

export function saveGridSetting(isOn: boolean) {
  try {
    localStorage.setItem(gridStorageKey, isOn ? "on" : "off");
  } catch {
    // The setting then lasts until the page is closed.
  }
}
