import { describe, expect, it } from "vitest";
import { equipment, equipmentKinds, initialStageItems, type StageItem } from "./equipment";
import {
  clampToStage,
  findOpenPosition,
  getEquipmentPosition,
  getItemBox,
  isInsideStage,
  labelOffset,
  stageBounds,
} from "./stageGeometry";

const { width, height } = stageBounds;

describe("isInsideStage", () => {
  it("includes the edges and excludes points beyond them", () => {
    expect(isInsideStage({ x: 0, y: 0 })).toBe(true);
    expect(isInsideStage({ x: width, y: height })).toBe(true);
    expect(isInsideStage({ x: width + 1, y: height })).toBe(false);
    expect(isInsideStage({ x: width, y: height + 1 })).toBe(false);
  });
});

describe("clampToStage", () => {
  it.each(equipmentKinds)("keeps the whole %s and its label on the stage", (kind) => {
    const { box } = equipment[kind];
    const topLeft = clampToStage({ kind }, { x: -5000, y: -5000 });
    const bottomRight = clampToStage({ kind }, { x: 5000, y: 5000 });

    expect(topLeft).toEqual({ x: -box.left, y: -box.top });
    expect(bottomRight.x + box.right).toBe(width);
    expect(bottomRight.y + box.bottom + labelOffset).toBeLessThan(height);
  });

  it("leaves the sample setup where it is", () => {
    for (const { kind, x, y } of initialStageItems) {
      expect(clampToStage({ kind }, { x, y })).toEqual({ x, y });
    }
  });
});

describe("rotated and unlabelled items", () => {
  it("swaps the sides of the box after a quarter turn", () => {
    const { box } = equipment["stage-keyboard"];
    const turned = getItemBox({ kind: "stage-keyboard", rotation: 90 });
    expect(turned.left).toBeCloseTo(-box.bottom);
    expect(turned.top).toBeCloseTo(box.left);
    expect(turned.right).toBeCloseTo(-box.top);
    expect(turned.bottom).toBeCloseTo(box.right);
  });

  it("uses the label's space when the label is hidden", () => {
    const { y } = clampToStage({ kind: "vocal-mic", labelHidden: true }, { x: 400, y: 5000 });
    expect(y + equipment["vocal-mic"].box.bottom).toBe(height);
  });
});

describe("getEquipmentPosition", () => {
  it("applies the grab offset", () => {
    expect(getEquipmentPosition({ kind: "vocal-mic" }, { x: 200, y: 200 }, { x: 5, y: -5 })).toEqual({
      x: 205,
      y: 195,
    });
  });

  it("follows the pointer off the stage, so items can be dragged away", () => {
    const pointer = { x: 200, y: height + 30 };
    expect(getEquipmentPosition({ kind: "vocal-mic" }, pointer, { x: 0, y: 0 })).toEqual(pointer);
  });
});

describe("findOpenPosition", () => {
  it("uses the middle of an empty stage", () => {
    expect(findOpenPosition({ kind: "vocal-mic" }, [])).toEqual({ x: width / 2, y: height / 2 });
  });

  it("gives each new item its own spot", () => {
    const items: StageItem[] = [];
    for (let id = 0; id < 10; id++) {
      const position = findOpenPosition({ kind: "guitar-amp" }, items);
      for (const item of items) {
        const isApart = Math.abs(item.x - position.x) >= 71 || Math.abs(item.y - position.y) >= 76;
        expect(isApart).toBe(true);
      }
      items.push({ id: String(id), kind: "guitar-amp", ...position, label: "" });
    }
  });

  it("falls back to the middle when the stage is full", () => {
    const items: StageItem[] = [];
    for (let x = 0; x <= width; x += 50) {
      for (let y = 0; y <= height; y += 50) {
        items.push({ id: `${x}-${y}`, kind: "drum-kit", x, y, label: "" });
      }
    }
    expect(findOpenPosition({ kind: "vocal-mic" }, items)).toEqual({ x: width / 2, y: height / 2 });
  });
});
