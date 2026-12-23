import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { initialStageItems, type StageItem } from "./equipment";
import { loadStageItems, saveStageItems } from "./stageStorage";

const storageKey = "stage-plot-builder:items:v1";
const mic: StageItem = { id: "mic", kind: "mic", x: 100, y: 100, label: "Mic" };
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
    saveStageItems([mic]);
    expect(loadStageItems()).toEqual([mic]);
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
    ["a missing label", JSON.stringify([{ ...mic, label: undefined }])],
  ])("falls back to the sample for %s", (_, value) => {
    stored.set(storageKey, value);
    expect(loadStageItems()).toBe(initialStageItems);
  });

  it("moves saved items inside the current limits", () => {
    stored.set(storageKey, JSON.stringify([{ ...mic, y: 340 }]));
    expect(loadStageItems()[0].y).toBeLessThan(340);
  });

  it("keeps working when storage is blocked", () => {
    const blocked = () => {
      throw new Error("blocked");
    };
    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked, removeItem: blocked });

    expect(() => saveStageItems([mic])).not.toThrow();
    expect(loadStageItems()).toBe(initialStageItems);
  });
});
