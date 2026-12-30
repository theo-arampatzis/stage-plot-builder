import { describe, expect, it } from "vitest";
import { equipment, equipmentKinds, type StageItem } from "./equipment";
import {
  clampToStage,
  findOpenPosition,
  getEquipmentPosition,
  getGroupFrame,
  getItemBox,
  getLabelPlace,
  getStageViewBox,
  getTextScale,
  isInsideStage,
  isSameArrangement,
  labelOffset,
  snapToGrid,
} from "./stageGeometry";
import { emptyPlot } from "./stagePlot";

const { stage } = emptyPlot;
const { width, height } = stage;

describe("isInsideStage", () => {
  it("includes the edges and excludes points beyond them", () => {
    expect(isInsideStage({ x: 0, y: 0 }, stage)).toBe(true);
    expect(isInsideStage({ x: width, y: height }, stage)).toBe(true);
    expect(isInsideStage({ x: width + 1, y: height }, stage)).toBe(false);
    expect(isInsideStage({ x: width, y: height + 1 }, stage)).toBe(false);
  });
});

describe("clampToStage", () => {
  it.each(equipmentKinds)("keeps the whole %s and its label on the stage", (kind) => {
    const { box } = equipment[kind];
    const topLeft = clampToStage({ kind }, { x: -5000, y: -5000 }, stage);
    const bottomRight = clampToStage({ kind }, { x: 5000, y: 5000 }, stage);

    expect(topLeft).toEqual({ x: -box.left, y: -box.top });
    expect(bottomRight.x + box.right).toBe(width);
    expect(bottomRight.y + box.bottom + labelOffset).toBeLessThan(height);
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
    const { y } = clampToStage({ kind: "vocal-mic", labelHidden: true }, { x: 400, y: 5000 }, stage);
    expect(y + equipment["vocal-mic"].box.bottom).toBe(height);
  });
});

describe("getEquipmentPosition", () => {
  it("applies the grab offset", () => {
    expect(getEquipmentPosition({ kind: "vocal-mic" }, { x: 200, y: 200 }, { x: 5, y: -5 }, stage, false)).toEqual({
      x: 205,
      y: 195,
    });
  });

  it("follows the pointer off the stage, so items can be dragged away", () => {
    const pointer = { x: 200, y: height + 30 };
    expect(getEquipmentPosition({ kind: "vocal-mic" }, pointer, { x: 0, y: 0 }, stage, true)).toEqual(pointer);
  });
});

describe("getStageViewBox", () => {
  it("leaves room for the caption around a narrow stage", () => {
    const narrow = { width: 300, height: 1200 };
    const view = getStageViewBox({ stage: narrow });
    expect(view.width).toBeGreaterThan(300 * getTextScale(narrow));
    expect(view.x + view.width / 2).toBe(150);
  });

  it("makes room on the sides with an audience only", () => {
    const front = getStageViewBox({ stage });
    const view = getStageViewBox({ stage, audience: ["left", "back"] });
    expect(view.x).toBeLessThan(front.x);
    expect(view.y).toBeLessThan(front.y);
    expect(view.x + view.width).toBe(front.x + front.width);
    expect(view.y + view.height).toBe(front.y + front.height);
  });
});

describe("snapToGrid", () => {
  it("counts from the middle of the stage", () => {
    expect(snapToGrid({ x: 408, y: 262 }, stage)).toEqual({ x: 400, y: 250 });
    expect(snapToGrid({ x: 408, y: 263 }, stage)).toEqual({ x: 400, y: 275 });
    expect(snapToGrid({ x: 380, y: 180 }, { width: 750, height: 350 })).toEqual({ x: 375, y: 175 });
  });
});

describe("getLabelPlace", () => {
  const amp = { kind: "guitar-amp", x: 400, y: 250 } as const;
  const { left, right, bottom } = getItemBox(amp);

  it("keeps the label on the same side of the item while it turns", () => {
    for (const rotation of [0, 45, 90, 135, 180, 225, 270, 315]) {
      const place = getLabelPlace({ ...amp, rotation }, 60, stage);
      const angle = (rotation * Math.PI) / 180;
      const dx = place.x - amp.x;
      const dy = place.y - amp.y;
      // Turned back, it is straight below the item.
      expect(dx * Math.cos(angle) + dy * Math.sin(angle), `${rotation}°`).toBeCloseTo((left + right) / 2);
      expect(dy * Math.cos(angle) - dx * Math.sin(angle), `${rotation}°`).toBeGreaterThan(bottom);
    }
  });

  it("never puts the text on its head", () => {
    const getAngle = (rotation: number) => getLabelPlace({ ...amp, rotation }, 60, stage).rotation;
    expect([0, 45, 90, 91, 180, 269, 270, 315].map(getAngle)).toEqual([0, 45, 90, -89, 0, 89, 270, 315]);
  });

  it("keeps long labels on the stage at every angle and corner", () => {
    const width = 250;
    for (let rotation = 0; rotation < 360; rotation += 5) {
      for (const corner of [{ x: 0, y: 0 }, { x: 5000, y: 0 }, { x: 0, y: 5000 }, { x: 5000, y: 5000 }]) {
        const item = { kind: "guitar-amp", rotation } as const;
        const place = getLabelPlace({ ...item, ...clampToStage(item, corner, stage) }, width, stage);
        const angle = (place.rotation * Math.PI) / 180;
        for (const end of [-width / 2, width / 2]) {
          const x = place.x + end * Math.cos(angle);
          const y = place.y + end * Math.sin(angle);
          const where = `${rotation}° at ${corner.x}, ${corner.y}`;
          expect(x, where).toBeGreaterThan(-1);
          expect(x, where).toBeLessThan(stage.width + 1);
          expect(y, where).toBeGreaterThan(-1);
          expect(y, where).toBeLessThan(stage.height + 1);
        }
      }
    }
  });
});

describe("clampToStage on a tiny stage", () => {
  it("puts an item that is larger than the stage in the middle", () => {
    const small = { width: 150, height: 150 };
    const item = { kind: "grand-piano", labelHidden: true } as const;
    const { x, y } = clampToStage(item, { x: 0, y: 0 }, small);
    const { left, right, top, bottom } = getItemBox(item);
    expect(x + (left + right) / 2).toBeCloseTo(75);
    expect(y + (top + bottom) / 2).toBeCloseTo(75);
  });
});

describe("findOpenPosition", () => {
  it("uses the middle of an empty stage", () => {
    expect(findOpenPosition({ kind: "vocal-mic" }, { ...emptyPlot, items: [] })).toEqual({ x: width / 2, y: height / 2 });
  });

  it("gives each new item its own spot", () => {
    const items: StageItem[] = [];
    for (let id = 0; id < 10; id++) {
      const position = findOpenPosition({ kind: "guitar-amp" }, { ...emptyPlot, items });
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
    expect(findOpenPosition({ kind: "vocal-mic" }, { ...emptyPlot, items })).toEqual({ x: width / 2, y: height / 2 });
  });
});

describe("the frame around several items", () => {
  const kit: StageItem = { id: "kit", kind: "drum-kit", x: 400, y: 180, label: "Kit" };
  const congas: StageItem = { id: "congas", kind: "congas", x: 350, y: 320, label: "Congas" };
  const before = [kit, congas];
  // A quarter turn around their middle, 375, 250, and 50 cm to the right.
  const after = [
    { ...kit, x: 495, y: 275, rotation: 90 },
    { ...congas, x: 355, y: 225, rotation: 90 },
  ];

  it("turns and moves with them", () => {
    expect(isSameArrangement(before, after)).toBe(true);
    expect(getGroupFrame(after, before)).toEqual({
      ...getGroupFrame(before),
      x: 425,
      y: 250,
      rotation: 90,
    });
  });

  it("is drawn anew when only one of them changed", () => {
    expect(isSameArrangement(before, [after[0], congas])).toBe(false);
    expect(isSameArrangement(before, [kit, { ...congas, x: 360 }])).toBe(false);
  });

  it("fits items that are turned the same way, and is straight around others", () => {
    const tilt = (item: StageItem, rotation: number) => ({ ...item, rotation });
    expect(getGroupFrame([tilt(kit, 15), tilt(congas, 15)]).rotation).toBe(15);
    expect(getGroupFrame([tilt(kit, 345), tilt(congas, 75)]).rotation).toBe(-15);
    expect(getGroupFrame([tilt(kit, 15), tilt(congas, 30)]).rotation).toBe(0);
  });
});
