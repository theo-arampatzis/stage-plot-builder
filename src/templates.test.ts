import { describe, expect, it } from "vitest";
import type { StageItem } from "./equipment";
import { clampToStage, getItemBox, getLabelPlace, getLabelScale } from "./stageGeometry";
import { labelFontSize } from "./stageLabel";
import { plotNameMaxLength, stageSizeLimits } from "./stagePlot";
import { templates } from "./templates";

describe.each(templates)("template $plot.name", ({ plot: { name, stage, items, channels } }) => {
  /** The artwork, and the label with a generous estimate of its width. */
  function getAreas(item: StageItem) {
    const { x, y, label } = item;
    const box = getItemBox(item);
    const scale = getLabelScale(stage);
    const width = label.length * labelFontSize * 0.55 * scale;
    const place = getLabelPlace(item, width, stage);
    // Labels in templates are level, or read upwards.
    expect([0, 270]).toContain(place.rotation);
    const isLevel = place.rotation === 0;
    const across = { before: 14 * scale, after: 4 * scale };
    return [
      { left: x + box.left, right: x + box.right, top: y + box.top, bottom: y + box.bottom },
      {
        left: place.x - (isLevel ? width / 2 : across.before),
        right: place.x + (isLevel ? width / 2 : across.after),
        top: place.y - (isLevel ? across.before : width / 2),
        bottom: place.y + (isLevel ? across.after : width / 2),
      },
    ];
  }

  it("fits on its stage", () => {
    expect(name.length).toBeLessThanOrEqual(plotNameMaxLength);
    for (const side of ["width", "height"] as const) {
      expect(stage[side]).toBeGreaterThanOrEqual(stageSizeLimits[side].min);
      expect(stage[side] % stageSizeLimits.step).toBe(0);
    }
    for (const item of items) {
      expect(clampToStage(item, item, stage), item.label).toEqual({ x: item.x, y: item.y });
      if (!item.labelHidden) {
        const [, label] = getAreas(item);
        expect(label.left, item.label).toBeGreaterThanOrEqual(0);
        expect(label.right, item.label).toBeLessThanOrEqual(stage.width);
      }
    }
    expect(channels.length).toBeGreaterThan(0);
  });

  it("has no items or labels on top of each other", () => {
    // Players without a label belong on their instrument.
    const labelled = items.filter(({ labelHidden }) => !labelHidden);
    const overlaps = labelled.flatMap((item, index) =>
      labelled
        .slice(index + 1)
        .filter((other) =>
          getAreas(item).some((a) =>
            getAreas(other).some(
              (b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom,
            ),
          ),
        )
        .map((other) => `${item.label} and ${other.label}`),
    );
    expect(overlaps).toEqual([]);
  });
});
