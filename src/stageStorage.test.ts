import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createChannels, editChannel } from "./channels";
import type { StageItem } from "./equipment";
import { samplePlot, type StagePlot } from "./stagePlot";
import { loadGridSetting, loadPlot, saveGridSetting, savePlot } from "./stageStorage";

const storageKey = "stage-plot-builder:plot:v3";
const storageKeyV2 = "stage-plot-builder:items:v2";
const { stage } = samplePlot;
const mic: StageItem = { id: "mic", kind: "vocal-mic", x: 100, y: 100, label: "Mic" };
const storageKeyV1 = "stage-plot-builder:items:v1";
let stored: Map<string, string>;

function plotOf(...items: StageItem[]): StagePlot {
  return { name: "", stage, items, channels: createChannels(items) };
}

beforeEach(() => {
  stored = new Map();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => stored.set(key, value),
    removeItem: (key: string) => stored.delete(key),
  });
});

afterEach(() => vi.unstubAllGlobals());

describe("stage storage", () => {
  it("restores saved items", () => {
    const edited = { ...mic, id: "edited", rotation: 45, scale: 1.5, labelHidden: true };
    const plot = {
      ...editChannel(plotOf(mic, edited), "mic:0", "notes", "Own mic"),
      name: "Summer tour",
      stage: { width: 1000, height: 650 },
      channelsHidden: true,
    };
    savePlot(plot);
    expect(loadPlot()).toEqual(plot);
  });

  it("restores an empty stage", () => {
    savePlot(plotOf());
    expect(loadPlot()).toEqual(plotOf());
  });

  it("uses the sample when nothing is saved, and never stores the sample", () => {
    expect(loadPlot()).toBe(samplePlot);
    savePlot(plotOf(mic));
    savePlot(samplePlot);
    expect(stored.size).toBe(0);
  });

  it.each([
    ["invalid JSON", "{bad"],
    ["data that isn't a plot", '{"a":1}'],
    ["an impossible stage size", JSON.stringify({ stage: { width: 5, height: 500 }, items: [mic] })],
    ["an invalid size", JSON.stringify({ stage, items: [{ ...mic, scale: 0 }] })],
    ["unknown equipment", JSON.stringify({ stage, items: [{ ...mic, kind: "tuba" }] })],
    ["a missing position", JSON.stringify({ stage, items: [{ ...mic, x: null }] })],
    ["an invalid rotation", JSON.stringify({ stage, items: [{ ...mic, rotation: "45" }] })],
    ["an invalid label setting", JSON.stringify({ stage, items: [{ ...mic, labelHidden: 1 }] })],
    ["a missing label", JSON.stringify({ stage, items: [{ ...mic, label: undefined }] })],
  ])("falls back to the sample for %s", (_, value) => {
    stored.set(storageKey, value);
    expect(loadPlot()).toBe(samplePlot);
  });

  it("moves saved items inside the current limits", () => {
    stored.set(storageKey, JSON.stringify({ stage, items: [{ ...mic, y: 499 }] }));
    expect(loadPlot().items[0].y).toBeLessThan(499);
  });

  it("keeps a stage saved by version 2, then removes the old copy", () => {
    stored.set(storageKeyV2, JSON.stringify([mic]));
    expect(loadPlot()).toEqual(plotOf(mic));
    savePlot(loadPlot());
    expect([...stored.keys()]).toEqual([storageKey]);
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

    savePlot(plot);
    expect([...stored.keys()]).toEqual([storageKey]);
    expect(loadPlot()).toEqual(plot);
  });

  it.each(["{bad", "[null]", '[{"id":"a","kind":"toString","x":100,"y":100,"label":"x"}]'])(
    "falls back to the sample for damaged version 1 data: %s",
    (value) => {
      stored.set(storageKeyV1, value);
      expect(loadPlot()).toBe(samplePlot);
    },
  );

  it("keeps working when storage is blocked", () => {
    const blocked = () => {
      throw new Error("blocked");
    };
    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked, removeItem: blocked });

    expect(() => savePlot(plotOf(mic))).not.toThrow();
    expect(loadPlot()).toBe(samplePlot);
    expect(() => saveGridSetting(false)).not.toThrow();
    expect(loadGridSetting()).toBe(true);
  });
});
