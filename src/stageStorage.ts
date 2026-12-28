import {
  channelTextLimits,
  createChannels,
  type Channel,
  type ChannelText,
} from "./channels";
import { equipment, equipmentKinds, type EquipmentKind, type StageItem } from "./equipment";
import { isCharacterId } from "./equipment-art/characters";
import { itemSizeLimits } from "./itemSize";
import { clampToStage } from "./stageGeometry";
import {
  audienceSides,
  emptyPlot,
  stageSizeLimits,
  type StagePlot,
  type StageSize,
} from "./stagePlot";

// Every plot has its own key, so two open tabs don't overwrite each other's plots.
const plotKeyPrefix = "stage-plot-builder:plots:v4:";
const currentKey = "stage-plot-builder:current";
const gridStorageKey = "stage-plot-builder:grid";

// Version 3 saved a single plot.
const storageKeyV3 = "stage-plot-builder:plot:v3";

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

/** `updatedAt` is in milliseconds, or 0 for a plot that isn't saved yet. */
export type SavedPlot = { id: string; plot: StagePlot; updatedAt: number };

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

  const { id, kind, x, y, label, rotation, labelHidden } = value;
  return (
    typeof id === "string" &&
    equipmentKinds.some((equipmentKind) => equipmentKind === kind) &&
    Number.isFinite(x) &&
    Number.isFinite(y) &&
    typeof label === "string" &&
    (rotation === undefined || Number.isFinite(rotation)) &&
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

function readOldPlot(): unknown {
  const savedV3 = localStorage.getItem(storageKeyV3);
  if (savedV3 !== null) return JSON.parse(savedV3);

  const savedV2 = localStorage.getItem(storageKeyV2);
  if (savedV2 !== null) return { stage: stageV2, items: JSON.parse(savedV2) };

  const savedV1: unknown = JSON.parse(localStorage.getItem(storageKeyV1) ?? "null");
  return Array.isArray(savedV1) ? { stage: stageV2, items: savedV1.map(convertFromV1) } : null;
}

/** Items could be resized once. They go back to their real size. What an item can't have is left out. */
function readItem(saved: StageItem & { scale?: unknown }, stage: StageSize): StageItem {
  const item = { ...saved };
  delete item.scale;
  if (!isCharacterId(item.character) || !equipment[item.kind].character) delete item.character;
  const { size } = item;
  const hasSize = isBetween(size?.width, itemSizeLimits) && isBetween(size?.depth, itemSizeLimits);
  if (item.kind !== "custom" || !hasSize) delete item.size;
  return { ...item, ...clampToStage(item, item, stage) };
}

/** Checks saved data, and returns null when it is damaged. */
function parsePlot(saved: unknown): StagePlot | null {
  if (!isRecord(saved)) return null;

  const { name, stage, audience, items, channels, channelsHidden } = saved;
  if (!isStageSize(stage) || !Array.isArray(items) || !items.every(isStageItem)) return null;

  const sides = audienceSides.filter((side) => Array.isArray(audience) && audience.includes(side));
  return {
    name: typeof name === "string" ? name : "",
    stage,
    ...(sides.length > 0 && { audience: sides }),
    items: items.map((item) => readItem(item, stage)),
    channels: readChannels(channels, items),
    ...(channelsHidden === true && { channelsHidden }),
  };
}

function readPlot(id: string): SavedPlot | null {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(plotKeyPrefix + id) ?? "null");
    const plot = parsePlot(saved);
    if (!plot || !isRecord(saved)) return null;

    return { id, plot, updatedAt: typeof saved.updatedAt === "number" ? saved.updatedAt : 0 };
  } catch {
    return null;
  }
}

/** Every saved plot, with the last edited one first. Damaged ones are left out. */
export function loadPlots(): SavedPlot[] {
  try {
    const keys = Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index));
    return keys
      .filter((key) => key?.startsWith(plotKeyPrefix))
      .map((key) => readPlot(key!.slice(plotKeyPrefix.length)))
      .filter((saved) => saved !== null)
      .sort((a, b) => b.updatedAt - a.updatedAt);
  } catch {
    return [];
  }
}

/** The plot to start with: the one that was open last, or an empty stage. */
export function loadCurrentPlot(): SavedPlot {
  const empty = { id: crypto.randomUUID(), plot: emptyPlot, updatedAt: 0 };
  try {
    const plots = loadPlots();
    const currentId = localStorage.getItem(currentKey);
    const last = plots.find(({ id }) => id === currentId) ?? plots[0];
    return last ?? { ...empty, plot: parsePlot(readOldPlot()) ?? emptyPlot };
  } catch {
    // Storage can be blocked or hold invalid JSON.
    return empty;
  }
}

/** Saves a plot if it has changed. Returns whether it is stored. */
export function savePlot(id: string, plot: StagePlot) {
  try {
    const saved = readPlot(id);
    if (JSON.stringify(saved?.plot) !== JSON.stringify(plot)) {
      const data = { ...plot, updatedAt: Date.now() };
      localStorage.setItem(plotKeyPrefix + id, JSON.stringify(data));
    }
    return true;
  } catch {
    // The editor still works when storage is blocked or full.
    return false;
  }
}

/** Saves the open plot, and remembers to open it next time. */
export function saveCurrentPlot(id: string, plot: StagePlot) {
  try {
    // An untouched empty stage isn't saved, so it doesn't fill the list of plots.
    const isUntouched = plot === emptyPlot && localStorage.getItem(plotKeyPrefix + id) === null;
    if (isUntouched) return true;
    if (!savePlot(id, plot)) return false;

    localStorage.setItem(currentKey, id);
    for (const key of [storageKeyV3, storageKeyV2, storageKeyV1]) localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function deletePlot(id: string) {
  try {
    localStorage.removeItem(plotKeyPrefix + id);
  } catch {
    // Nothing can be saved then either.
  }
}

/** Calls back when another tab saves a plot, or deletes one. Returns a function that stops it. */
export function watchPlots(onChange: (id: string, plot: StagePlot | null) => void) {
  function handleStorage({ key }: StorageEvent) {
    if (!key?.startsWith(plotKeyPrefix)) return;

    const id = key.slice(plotKeyPrefix.length);
    onChange(id, readPlot(id)?.plot ?? null);
  }

  window.addEventListener("storage", handleStorage);
  return () => window.removeEventListener("storage", handleStorage);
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
