import { describe, expect, it } from "vitest";
import type { StageItem } from "./equipment";
import {
  duplicateItem,
  nudgeItem,
  reorderItem,
  rotateItem,
  toggleItemLabel,
} from "./stageEditing";
import { getItemBox, stageBounds } from "./stageGeometry";

const mic: StageItem = { id: "mic", kind: "vocal-mic", x: 200, y: 200, label: "Mic" };
const amp: StageItem = { id: "amp", kind: "guitar-amp", x: 500, y: 200, label: "Amp" };
const keys: StageItem = { id: "keys", kind: "stage-keyboard", x: 400, y: 24, label: "Keys" };

describe("nudgeItem", () => {
  it("moves one item and leaves the others alone", () => {
    const [moved, other] = nudgeItem([mic, amp], "mic", 5, -5);
    expect(moved).toEqual({ ...mic, x: 205, y: 195 });
    expect(other).toBe(amp);
  });

  it("stops at the edge, and then changes nothing", () => {
    const atEdge = nudgeItem([mic], "mic", -5000, 0);
    expect(atEdge[0].x).toBe(20);
    expect(nudgeItem(atEdge, "mic", -5, 0)[0]).toBe(atEdge[0]);
  });
});

describe("rotateItem", () => {
  it("wraps around in both directions", () => {
    expect(rotateItem([mic], "mic", -15)[0].rotation).toBe(345);
    expect(rotateItem([{ ...mic, rotation: 345 }], "mic", 15)[0].rotation).toBe(0);
  });

  it("keeps a long item on the stage when it turns next to an edge", () => {
    const [turned] = rotateItem([keys], "keys", 90);
    expect(turned.y + getItemBox(turned).top).toBeCloseTo(stageBounds.y);
  });
});

describe("toggleItemLabel", () => {
  it("makes room for the label when it is shown at the front edge", () => {
    const hidden = nudgeItem(toggleItemLabel([mic], "mic"), "mic", 0, 5000);
    const [shown] = toggleItemLabel(hidden, "mic");
    expect(shown.labelHidden).toBe(false);
    expect(shown.y).toBeLessThan(hidden[0].y);
  });
});

describe("duplicateItem", () => {
  it("copies everything but the id, next to the original", () => {
    const original = { ...amp, rotation: 30, labelHidden: true };
    const [first, copy] = duplicateItem([original], "amp", "copy");
    expect(first).toBe(original);
    expect(copy).toEqual({ ...original, id: "copy", x: copy.x, y: copy.y });

    const distance = Math.hypot(copy.x - amp.x, copy.y - amp.y);
    expect(distance).toBeGreaterThan(50);
    expect(distance).toBeLessThan(130);
  });

  it("doesn't hide the original when the stage is full", () => {
    const crowd: StageItem[] = [];
    for (let x = 0; x <= 800; x += 50) {
      for (let y = 0; y <= 500; y += 50) crowd.push({ ...mic, id: `${x}-${y}`, kind: "drum-kit", x, y });
    }
    const copy = duplicateItem([...crowd, mic], "mic", "copy").at(-1)!;
    expect(copy).toMatchObject({ id: "copy", x: 220, y: 220 });
  });
});

describe("reorderItem", () => {
  it("moves an item to the front or the back", () => {
    expect(reorderItem([mic, amp, keys], "amp", "front")).toEqual([mic, keys, amp]);
    expect(reorderItem([mic, amp, keys], "amp", "back")).toEqual([amp, mic, keys]);
  });
});
