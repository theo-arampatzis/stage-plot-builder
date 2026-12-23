import { describe, expect, it } from "vitest";
import { equipmentKinds, equipmentLayout, initialStageItems } from "./equipment";
import { clampToStage, getEquipmentPosition, isInsideStage, stageBounds } from "./stageGeometry";

const right = stageBounds.x + stageBounds.width;
const bottom = stageBounds.y + stageBounds.height;

describe("isInsideStage", () => {
  it("includes the edges and excludes points beyond them", () => {
    expect(isInsideStage({ x: stageBounds.x, y: stageBounds.y })).toBe(true);
    expect(isInsideStage({ x: right, y: bottom })).toBe(true);
    expect(isInsideStage({ x: right + 1, y: bottom })).toBe(false);
    expect(isInsideStage({ x: right, y: bottom + 1 })).toBe(false);
  });
});

describe("clampToStage", () => {
  it.each(equipmentKinds)("keeps the whole %s and its label on the stage", (kind) => {
    const { halfWidth, top, labelY } = equipmentLayout[kind];
    const topLeft = clampToStage(kind, { x: -1000, y: -1000 });
    const bottomRight = clampToStage(kind, { x: 1000, y: 1000 });

    expect(topLeft).toEqual({ x: stageBounds.x + halfWidth, y: stageBounds.y + top });
    expect(bottomRight.x).toBe(right - halfWidth);
    expect(bottomRight.y + labelY).toBeLessThan(bottom);
  });

  it("leaves the sample setup where it is", () => {
    for (const { kind, x, y } of initialStageItems) {
      expect(clampToStage(kind, { x, y })).toEqual({ x, y });
    }
  });
});

describe("getEquipmentPosition", () => {
  it("applies the grab offset", () => {
    expect(getEquipmentPosition("mic", { x: 200, y: 200 }, { x: 5, y: -5 })).toEqual({
      x: 205,
      y: 195,
    });
  });

  it("follows the pointer off the stage, so items can be dragged away", () => {
    expect(getEquipmentPosition("mic", { x: 200, y: 390 }, { x: 0, y: 0 })).toEqual({
      x: 200,
      y: 390,
    });
  });
});
