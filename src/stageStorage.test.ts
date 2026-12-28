import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createChannels, editChannel } from "./channels";
import type { StageItem } from "./equipment";
import { emptyPlot, type AudienceSide, type StagePlot } from "./stagePlot";
import {
  deletePlot,
  loadCurrentPlot,
  loadGridSetting,
  loadPlots,
  saveCurrentPlot,
  saveGridSetting,
  savePlot,
} from "./stageStorage";

const storageKey = "stage-plot-builder:plot:v3";
const newKeys = ["stage-plot-builder:plots:v4:a", "stage-plot-builder:current"];
const storageKeyV2 = "stage-plot-builder:items:v2";
const { stage } = emptyPlot;
const mic: StageItem = { id: "mic", kind: "vocal-mic", x: 100, y: 100, label: "Mic" };
const storageKeyV1 = "stage-plot-builder:items:v1";
let stored: Map<string, string>;

function plotOf(...items: StageItem[]): StagePlot {
  return { name: "", stage, items, channels: createChannels(items) };
}

const loadPlot = () => loadCurrentPlot().plot;

beforeEach(() => {
  stored = new Map();
  vi.stubGlobal("localStorage", {
    get length() {
      return stored.size;
    },
    key: (index: number) => [...stored.keys()][index] ?? null,
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => stored.set(key, value),
    removeItem: (key: string) => stored.delete(key),
  });
});

afterEach(() => vi.unstubAllGlobals());

describe("stage storage", () => {
  it("restores saved items", () => {
    const edited = { ...mic, id: "edited", rotation: 45, labelHidden: true };
    const plot = {
      ...editChannel(plotOf(mic, edited), "mic:0", "notes", "Own mic"),
      name: "Summer tour",
      stage: { width: 1000, height: 650 },
      channelsHidden: true,
      audience: ["left", "back"] satisfies AudienceSide[],
    };
    saveCurrentPlot("a", plot);
    expect(loadPlot()).toEqual(plot);
  });

  it("restores an empty stage", () => {
    saveCurrentPlot("a", plotOf());
    expect(loadPlot()).toEqual(plotOf());
  });

  it("starts with an empty stage, which is only stored after a change", () => {
    expect(loadPlot()).toBe(emptyPlot);
    saveCurrentPlot("a", emptyPlot);
    expect(stored.size).toBe(0);
  });

  it.each([
    ["invalid JSON", "{bad"],
    ["data that isn't a plot", '{"a":1}'],
    ["an impossible stage size", JSON.stringify({ stage: { width: 5, height: 500 }, items: [mic] })],
    ["unknown equipment", JSON.stringify({ stage, items: [{ ...mic, kind: "tuba" }] })],
    ["a missing position", JSON.stringify({ stage, items: [{ ...mic, x: null }] })],
    ["an invalid rotation", JSON.stringify({ stage, items: [{ ...mic, rotation: "45" }] })],
    ["an invalid label setting", JSON.stringify({ stage, items: [{ ...mic, labelHidden: 1 }] })],
    ["a missing label", JSON.stringify({ stage, items: [{ ...mic, label: undefined }] })],
  ])("falls back to an empty stage for %s", (_, value) => {
    stored.set(storageKey, value);
    expect(loadPlot()).toBe(emptyPlot);
  });

  it("leaves out sides that don't exist", () => {
    stored.set(storageKey, JSON.stringify({ stage, items: [mic], audience: ["right", "top"] }));
    expect(loadPlot().audience).toEqual(["right"]);
  });

  it("keeps characters, but not unknown ones or those of equipment", () => {
    const singer = { ...mic, kind: "singer", y: 200 };
    const items = [
      { ...singer, character: "mei" },
      { ...singer, character: "nobody" },
      { ...mic, character: "mei" },
    ];
    stored.set(storageKey, JSON.stringify({ stage, items }));
    expect(loadPlot().items.map(({ character }) => character)).toEqual(["mei", undefined, undefined]);
  });

  it("keeps the size of custom items only, when it is valid", () => {
    const size = { width: 200, depth: 150 };
    const riser = { ...mic, kind: "custom", y: 200 };
    const items = [{ ...riser, size }, { ...riser, size: { width: 200, depth: -1 } }, { ...mic, size }];
    stored.set(storageKey, JSON.stringify({ stage, items }));
    expect(loadPlot().items.map((item) => item.size)).toEqual([size, undefined, undefined]);
  });

  it("puts items that were resized back to their real size", () => {
    stored.set(storageKey, JSON.stringify({ stage, items: [{ ...mic, scale: 1.5 }] }));
    expect(loadPlot().items).toEqual([mic]);
  });

  it("moves saved items inside the current limits", () => {
    stored.set(storageKey, JSON.stringify({ stage, items: [{ ...mic, y: 499 }] }));
    expect(loadPlot().items[0].y).toBeLessThan(499);
  });

  it("keeps a stage saved by version 2, then removes the old copy", () => {
    stored.set(storageKeyV2, JSON.stringify([mic]));
    expect(loadPlot()).toEqual(plotOf(mic));
    saveCurrentPlot("a", loadPlot());
    expect([...stored.keys()]).toEqual(newKeys);
  });

  it("opens a plot saved before plots had names", () => {
    stored.set(storageKey, JSON.stringify({ stage, items: [mic] }));
    expect(loadPlot()).toEqual(plotOf(mic));
  });

  it("rebuilds a damaged channel list, and leaves out channels of missing items", () => {
    const plot = plotOf(mic);
    stored.set(storageKey, JSON.stringify({ ...plot, channels: [{ id: 5 }] }));
    expect(loadPlot()).toEqual(plot);

    const lost = { ...plot.channels[0], id: "lost", itemId: "lost" };
    stored.set(storageKey, JSON.stringify({ ...plot, channels: [...plot.channels, lost] }));
    expect(loadPlot()).toEqual(plot);
  });

  it("keeps several plots, with the last edited one first", () => {
    vi.useFakeTimers({ now: 1000 });
    savePlot("a", plotOf(mic));
    vi.setSystemTime(2000);
    savePlot("b", plotOf());
    expect(loadPlots().map(({ id }) => id)).toEqual(["b", "a"]);

    // Saving without a change doesn't count as an edit.
    vi.setSystemTime(3000);
    savePlot("a", plotOf(mic));
    expect(loadPlots().map(({ id }) => id)).toEqual(["b", "a"]);
    savePlot("a", { ...plotOf(mic), name: "Tour" });
    expect(loadPlots().map(({ id, updatedAt }) => [id, updatedAt])).toEqual([["a", 3000], ["b", 2000]]);

    deletePlot("a");
    expect(loadPlots().map(({ id }) => id)).toEqual(["b"]);
    vi.useRealTimers();
  });

  it("opens the plot that was open last", () => {
    savePlot("a", plotOf());
    saveCurrentPlot("b", plotOf(mic));
    savePlot("c", plotOf());
    expect(loadCurrentPlot()).toMatchObject({ id: "b", plot: plotOf(mic) });

    deletePlot("b");
    expect(["a", "c"]).toContain(loadCurrentPlot().id);
  });

  it("leaves out a damaged plot without deleting it", () => {
    savePlot("a", plotOf(mic));
    stored.set("stage-plot-builder:plots:v4:bad", "{bad");
    expect(loadPlots().map(({ id }) => id)).toEqual(["a"]);
    expect(stored.has("stage-plot-builder:plots:v4:bad")).toBe(true);
  });

  it("remembers whether the grid is on, starting with on", () => {
    expect(loadGridSetting()).toBe(true);
    saveGridSetting(false);
    expect(loadGridSetting()).toBe(false);
  });

  it("converts a stage saved by version 1, then removes the old copy", () => {
    const saved = [
      { id: "a", kind: "amp", x: 300, y: 180, label: "My amp" },
      { id: "b", kind: "mic", x: 160, y: 180, label: "My mic" },
    ];
    stored.set(storageKeyV1, JSON.stringify(saved));

    const plot = loadPlot();
    expect(plot).toEqual(plotOf(
      { id: "a", kind: "guitar-amp", x: 400, y: 250, label: "My amp" },
      { id: "b", kind: "vocal-mic", x: 200, y: 250, label: "My mic" },
    ));

    saveCurrentPlot("a", plot);
    expect([...stored.keys()]).toEqual(newKeys);
    expect(loadPlot()).toEqual(plot);
  });

  it.each(["{bad", "[null]", '[{"id":"a","kind":"toString","x":100,"y":100,"label":"x"}]'])(
    "falls back to an empty stage for damaged version 1 data: %s",
    (value) => {
      stored.set(storageKeyV1, value);
      expect(loadPlot()).toBe(emptyPlot);
    },
  );

  it("keeps working when storage is blocked", () => {
    const blocked = () => {
      throw new Error("blocked");
    };
    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked, removeItem: blocked });

    expect(savePlot("a", plotOf(mic))).toBe(false);
    expect(saveCurrentPlot("a", plotOf(mic))).toBe(false);
    expect(loadPlots()).toEqual([]);
    expect(() => deletePlot("a")).not.toThrow();
    expect(loadPlot()).toBe(emptyPlot);
    expect(() => saveGridSetting(false)).not.toThrow();
    expect(loadGridSetting()).toBe(true);
  });
});
