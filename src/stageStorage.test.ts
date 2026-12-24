import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { initialStageItems, type StageItem } from "./equipment";
import { loadStageItems, saveStageItems } from "./stageStorage";

const storageKey = "stage-plot-builder:items:v2";
const mic: StageItem = { id: "mic", kind: "vocal-mic", x: 100, y: 100, label: "Mic" };
const storageKeyV1 = "stage-plot-builder:items:v1";
let stored: Map<string, string>;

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
    const edited = { ...mic, id: "edited", rotation: 45, labelHidden: true };
    saveStageItems([mic, edited]);
    expect(loadStageItems()).toEqual([mic, edited]);
  });

  it("restores an empty stage", () => {
    saveStageItems([]);
    expect(loadStageItems()).toEqual([]);
  });

  it("uses the sample when nothing is saved, and never stores the sample", () => {
    expect(loadStageItems()).toBe(initialStageItems);
    saveStageItems([mic]);
    saveStageItems(initialStageItems);
    expect(stored.size).toBe(0);
  });

  it.each([
    ["invalid JSON", "{bad"],
    ["data that isn't a list", '{"a":1}'],
    ["unknown equipment", JSON.stringify([{ ...mic, kind: "tuba" }])],
    ["a position off the stage", JSON.stringify([{ ...mic, x: 9999 }])],
    ["an invalid rotation", JSON.stringify([{ ...mic, rotation: "45" }])],
    ["an invalid label setting", JSON.stringify([{ ...mic, labelHidden: 1 }])],
    ["a missing label", JSON.stringify([{ ...mic, label: undefined }])],
  ])("falls back to the sample for %s", (_, value) => {
    stored.set(storageKey, value);
    expect(loadStageItems()).toBe(initialStageItems);
  });

  it("moves saved items inside the current limits", () => {
    stored.set(storageKey, JSON.stringify([{ ...mic, y: 499 }]));
    expect(loadStageItems()[0].y).toBeLessThan(499);
  });

  it("converts a stage saved by version 1, then removes the old copy", () => {
    const saved = [
      { id: "a", kind: "amp", x: 300, y: 180, label: "My amp" },
      { id: "b", kind: "mic", x: 160, y: 180, label: "My mic" },
    ];
    stored.set(storageKeyV1, JSON.stringify(saved));

    const items = loadStageItems();
    expect(items).toEqual([
      { id: "a", kind: "guitar-amp", x: 400, y: 250, label: "My amp" },
      { id: "b", kind: "vocal-mic", x: 200, y: 250, label: "My mic" },
    ]);

    saveStageItems(items);
    expect([...stored.keys()]).toEqual([storageKey]);
    expect(loadStageItems()).toEqual(items);
  });

  it.each(["{bad", "[null]", '[{"id":"a","kind":"toString","x":100,"y":100,"label":"x"}]'])(
    "falls back to the sample for damaged version 1 data: %s",
    (value) => {
      stored.set(storageKeyV1, value);
      expect(loadStageItems()).toBe(initialStageItems);
    },
  );

  it("keeps working when storage is blocked", () => {
    const blocked = () => {
      throw new Error("blocked");
    };
    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked, removeItem: blocked });

    expect(() => saveStageItems([mic])).not.toThrow();
    expect(loadStageItems()).toBe(initialStageItems);
  });
});
