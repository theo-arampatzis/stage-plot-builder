import { describe, expect, it } from "vitest";
import { getViewWithPoint, getVisibleArea } from "./stageView";

const whole = { x: -10, y: -10, width: 820, height: 570 };
const phone = { width: 410, height: 600 };

describe("getVisibleArea", () => {
  it("shows everything, in the middle, without zoom", () => {
    const area = getVisibleArea(whole, phone, { zoom: 1, x: 0, y: 0 });
    expect(area).toMatchObject({ x: -10, width: 820, pixel: 2, center: { x: 400, y: 275 } });
    expect(area.height).toBe(1200);
  });

  it("stops at the edges when zoomed in", () => {
    const area = getVisibleArea(whole, phone, { zoom: 4, x: -5000, y: 5000 });
    expect(area.x).toBe(-10);
    expect(area.y + area.height).toBe(560);
  });
});

describe("getViewWithPoint", () => {
  it("keeps a point under the finger while zooming", () => {
    const point = { x: 300, y: 200 };
    const offset = { x: 50, y: -40 };
    const view = getViewWithPoint(whole, phone, 4, point, offset);
    const { center, pixel } = getVisibleArea(whole, phone, view);
    expect(center.x + offset.x * pixel).toBeCloseTo(point.x);
    expect(center.y + offset.y * pixel).toBeCloseTo(point.y);
  });
});
