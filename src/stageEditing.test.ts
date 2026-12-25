import { describe, expect, it } from "vitest";
import type { StageItem } from "./equipment";
import {
  duplicateItem,
  getDraggedRotation,
  getDraggedScale,
  getOverlaps,
  nudgeItem,
  reorderItem,
  resetItemSize,
  resizeItem,
  resizeStage,
  rotateItem,
  toggleItemLabel,
} from "./stageEditing";
import { clampToStage, getItemBox } from "./stageGeometry";
import { emptyPlot, type StagePlot } from "./stagePlot";
import { templates } from "./templates";

const mic: StageItem = { id: "mic", kind: "vocal-mic", x: 200, y: 200, label: "Mic" };
const amp: StageItem = { id: "amp", kind: "guitar-amp", x: 500, y: 200, label: "Amp" };
const keys: StageItem = { id: "keys", kind: "stage-keyboard", x: 400, y: 24, label: "Keys" };

function plotOf(...items: StageItem[]): StagePlot {
  return { ...emptyPlot, items };
}

describe("nudgeItem", () => {
  it("moves one item and leaves the others alone", () => {
    const [moved, other] = nudgeItem(plotOf(mic, amp), "mic", 5, -5).items;
    expect(moved).toEqual({ ...mic, x: 205, y: 195 });
    expect(other).toBe(amp);
  });

  it("stops at the edge, and then changes nothing", () => {
    const atEdge = nudgeItem(plotOf(mic), "mic", -5000, 0);
    expect(atEdge.items[0].x).toBe(20);
    expect(nudgeItem(atEdge, "mic", -5, 0).items[0]).toBe(atEdge.items[0]);
  });
});

describe("rotateItem", () => {
  it("wraps around in both directions", () => {
    expect(rotateItem(plotOf(mic), "mic", -15).items[0].rotation).toBe(345);
    expect(rotateItem(plotOf({ ...mic, rotation: 345 }), "mic", 15).items[0].rotation).toBe(0);
  });

  it("keeps a long item on the stage when it turns next to an edge", () => {
    const [turned] = rotateItem(plotOf(keys), "keys", 90).items;
    expect(turned.y + getItemBox(turned).top).toBeCloseTo(0);
  });
});

describe("item size", () => {
  it("stays between half and double, and returns to the real size", () => {
    const large = resizeItem(plotOf(mic), "mic", 5);
    expect(large.items[0].scale).toBe(2);
    expect(resizeItem(large, "mic", 0.1).items[0]).toBe(large.items[0]);
    expect(resizeItem(plotOf(mic), "mic", -5).items[0].scale).toBe(0.5);
    expect(resetItemSize(large, "mic").items[0].scale).toBe(1);
    expect(resetItemSize(plotOf(mic), "mic").items[0]).toBe(mic);
  });
});

describe("dragging the handles", () => {
  const above = { x: 200, y: 150 };

  it("turns towards the pointer in steps", () => {
    expect(getDraggedRotation(mic, above, { x: 250, y: 200 }, 15)).toBe(90);
    expect(getDraggedRotation(mic, above, { x: 150, y: 200 }, 15)).toBe(270);
    expect(getDraggedRotation(mic, above, { x: 207, y: 150 }, 15)).toBe(15);
    expect(getDraggedRotation(mic, above, { x: 207, y: 150 }, 1)).toBe(8);
  });

  it("resizes with the distance from the item", () => {
    expect(getDraggedScale(mic, above, { x: 200, y: 125 })).toBe(1.5);
    expect(getDraggedScale({ ...mic, scale: 1.5 }, above, { x: 200, y: 160 })).toBe(1.2);
    expect(getDraggedScale(mic, above, mic)).toBe(0.5);
  });
});

describe("toggleItemLabel", () => {
  it("makes room for the label when it is shown at the front edge", () => {
    const hidden = nudgeItem(toggleItemLabel(plotOf(mic), "mic"), "mic", 0, 5000);
    const [shown] = toggleItemLabel(hidden, "mic").items;
    expect(shown.labelHidden).toBe(false);
    expect(shown.y).toBeLessThan(hidden.items[0].y);
  });
});

describe("duplicateItem", () => {
  it("copies everything but the id, next to the original", () => {
    const original = { ...amp, rotation: 30, scale: 1.2, labelHidden: true };
    const [first, copy] = duplicateItem(plotOf(original), "amp", "copy").items;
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
    const copy = duplicateItem(plotOf(...crowd, mic), "mic", "copy").items.at(-1)!;
    expect(copy).toMatchObject({ id: "copy", x: 225, y: 225 });
  });
});

describe("layers", () => {
  it("moves an item to the front or the back", () => {
    const plot = plotOf(mic, amp, keys);
    expect(reorderItem(plot, "amp", "front").items).toEqual([mic, keys, amp]);
    expect(reorderItem(plot, "amp", "back").items).toEqual([amp, mic, keys]);
  });

  it("knows what an item covers, and what covers it", () => {
    const near = { ...amp, id: "near", x: 230 };
    const plot = plotOf(mic, near, keys);
    expect(getOverlaps(plot, mic)).toEqual({ above: true, below: false });
    expect(getOverlaps(plot, near)).toEqual({ above: false, below: true });
    expect(getOverlaps(plot, keys)).toEqual({ above: false, below: false });
  });
});

describe("resizeStage", () => {
  it("keeps the layout in the middle of a larger stage", () => {
    const { stage, items } = resizeStage(plotOf(mic), { width: 1000, height: 600 });
    expect(stage).toEqual({ width: 1000, height: 600 });
    expect(items[0]).toMatchObject({ x: 300, y: 250 });
  });

  it("keeps every item inside a smaller stage", () => {
    const small = resizeStage(templates[0].plot, { width: 300, height: 200 });
    for (const item of small.items) {
      const { x, y } = clampToStage(item, item, small.stage);
      expect(item.x).toBeCloseTo(x);
      expect(item.y).toBeCloseTo(y);
    }
  });
});
