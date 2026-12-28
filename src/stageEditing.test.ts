import { describe, expect, it } from "vitest";
import { createChannels } from "./channels";
import type { StageItem } from "./equipment";
import {
  changeCharacter,
  duplicateItems,
  getDraggedRotation,
  getOverlaps,
  moveItems,
  removeItems,
  reorderItem,
  resizeItem,
  resizeStage,
  rotateItem,
  rotateItems,
  toggleAudience,
  toggleItemLabel,
  turnItems,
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

function createPlot(...items: StageItem[]): StagePlot {
  return { ...plotOf(...items), channels: createChannels(items) };
}

describe("moveItems", () => {
  it("moves one item and leaves the others alone", () => {
    const [moved, other] = moveItems(plotOf(mic, amp), ["mic"], { x: 5, y: -5 }).items;
    expect(moved).toEqual({ ...mic, x: 205, y: 195 });
    expect(other).toBe(amp);
  });

  it("stops at the edge, and then changes nothing", () => {
    const atEdge = moveItems(plotOf(mic), ["mic"], { x: -5000, y: 0 });
    expect(atEdge.items[0].x).toBe(20);
    expect(moveItems(atEdge, ["mic"], { x: -5, y: 0 }).items[0]).toBe(atEdge.items[0]);
  });
});

describe("several items", () => {
  it("move together, and stop together at the edge", () => {
    const [first, second] = moveItems(plotOf(mic, amp), ["mic", "amp"], { x: 5000, y: 10 }).items;
    expect(second.x + getItemBox(second).right).toBeCloseTo(800);
    expect(second.x - first.x).toBe(amp.x - mic.x);
    expect([first.y, second.y]).toEqual([210, 210]);
  });

  it("are copied with their distances and channels, without covering anything", () => {
    const newIds = new Map([["mic", "mic-2"], ["amp", "amp-2"]]);
    const { items, channels } = duplicateItems(createPlot(mic, amp), newIds);
    const [, , micCopy, ampCopy] = items;
    expect(items.map(({ id }) => id)).toEqual(["mic", "amp", "mic-2", "amp-2"]);
    expect(ampCopy.x - micCopy.x).toBe(amp.x - mic.x);
    expect(ampCopy.y).toBe(micCopy.y);
    expect(getOverlaps({ ...emptyPlot, items }, micCopy).below).toBe(false);
    expect(channels.map(({ itemId }) => itemId).toSorted()).toEqual(["amp", "amp-2", "mic", "mic-2"]);
  });

  it("turn together around their middle, and come back after a full turn", () => {
    const kit: StageItem = { id: "kit", kind: "drum-kit", x: 400, y: 250, label: "Drums" };
    const drummer: StageItem = { id: "drummer", kind: "drummer", x: 400, y: 200, label: "", labelHidden: true };
    const ids = ["kit", "drummer"];
    const [turnedKit, turnedDrummer] = rotateItems(plotOf(kit, drummer), ids, 90).items;
    // The drummer was behind the kit, and is now to its right.
    expect(turnedKit).toEqual({ ...kit, x: 375, y: 225, rotation: 90 });
    expect(turnedDrummer).toEqual({ ...drummer, x: 425, y: 225, rotation: 90 });

    let plot = plotOf(kit, drummer);
    for (let turn = 0; turn < 24; turn++) plot = rotateItems(plot, ids, 15);
    expect(plot.items[0].x).toBeCloseTo(400, 1);
    expect(plot.items[1].y).toBeCloseTo(200, 1);
    expect(plot.items[1].rotation).toBe(0);
  });

  it("stay on the stage when they turn, or don't turn without room", () => {
    const near = [{ ...mic, y: 60 }, { ...amp, x: 300, y: 60 }];
    const turned = rotateItems(plotOf(...near), ["mic", "amp"], 90).items;
    for (const item of turned) {
      const { x, y } = clampToStage(item, item, emptyPlot.stage);
      expect(Math.hypot(x - item.x, y - item.y)).toBeLessThan(0.01);
    }
    expect(Math.hypot(turned[0].x - turned[1].x, turned[0].y - turned[1].y)).toBeCloseTo(100, 1);

    const wide = plotOf({ ...mic, x: 40 }, { ...amp, x: 740 });
    expect(rotateItems(wide, ["mic", "amp"], 90)).toBe(wide);
  });

  it("turn by hand from where they were, and go back exactly", () => {
    const before = plotOf(mic, amp, keys);
    const group = [mic, amp];
    const turned = turnItems(turnItems(before, group, 40), group, 90);
    expect(turned).toEqual(rotateItems(before, ["mic", "amp"], 90));
    expect(turnItems(turned, group, 0).items).toEqual(before.items);

  });

  it("are removed with their channels", () => {
    const { items, channels } = removeItems(createPlot(mic, amp, keys), ["mic", "keys"]);
    expect(items).toEqual([amp]);
    expect(channels.map(({ itemId }) => itemId)).toEqual(["amp"]);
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

describe("dragging the turn handle", () => {
  const above = { x: 200, y: 150 };

  it("turns towards the pointer in steps", () => {
    expect(getDraggedRotation(mic, above, { x: 250, y: 200 }, 15)).toBe(90);
    expect(getDraggedRotation(mic, above, { x: 150, y: 200 }, 15)).toBe(270);
    expect(getDraggedRotation(mic, above, { x: 207, y: 150 }, 15)).toBe(15);
    expect(getDraggedRotation(mic, above, { x: 207, y: 150 }, 1)).toBe(8);
  });
});

describe("toggleItemLabel", () => {
  it("makes room for the label when it is shown at the front edge", () => {
    const hidden = moveItems(toggleItemLabel(plotOf(mic), "mic"), ["mic"], { x: 0, y: 5000 });
    const [shown] = toggleItemLabel(hidden, "mic").items;
    expect(shown.labelHidden).toBe(false);
    expect(shown.y).toBeLessThan(hidden.items[0].y);
  });
});

describe("changeCharacter", () => {
  it("changes only who plays", () => {
    const player: StageItem = { id: "player", kind: "bassist", x: 200, y: 200, label: "Bass", rotation: 45 };
    const [changed] = changeCharacter(plotOf(player), "player", "zola").items;
    expect(changed).toEqual({ ...player, character: "zola" });
  });
});

describe("resizeItem", () => {
  const riser: StageItem = { id: "riser", kind: "custom", x: 750, y: 200, label: "Riser" };

  it("changes the real size, and stays on the stage", () => {
    const [wide] = resizeItem(plotOf(riser), "riser", { width: 300, depth: 200 }).items;
    expect(getItemBox(wide)).toEqual({ left: -150, top: -100, right: 150, bottom: 100 });
    expect(wide.x).toBe(650);
  });

  it("changes nothing when the size stays the same", () => {
    expect(resizeItem(plotOf(riser), "riser", { width: 100, depth: 100 }).items[0]).toBe(riser);
  });
});

describe("duplicateItems", () => {
  it("copies everything but the id, next to the original", () => {
    const original = { ...amp, rotation: 30, labelHidden: true };
    const [first, copy] = duplicateItems(plotOf(original), new Map([["amp", "copy"]])).items;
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
    const copy = duplicateItems(plotOf(...crowd, mic), new Map([["mic", "copy"]])).items.at(-1)!;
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

describe("toggleAudience", () => {
  it("adds sides in a fixed order, and removes them again", () => {
    const both = toggleAudience(toggleAudience(emptyPlot, "right"), "left");
    expect(both.audience).toEqual(["left", "right"]);
    const none = toggleAudience(toggleAudience(both, "left"), "right");
    expect(none).toEqual(emptyPlot);
    expect(none).not.toHaveProperty("audience");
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
