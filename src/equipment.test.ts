import { describe, expect, it } from "vitest";
import { equipmentKinds, findEquipment } from "./equipment";

describe("findEquipment", () => {
  it("returns everything without a search or category", () => {
    expect(findEquipment("  ", null)).toEqual(equipmentKinds);
  });

  it("filters by category", () => {
    expect(findEquipment("", "amps")).toEqual(["guitar-amp", "guitar-stack", "bass-amp"]);
  });

  it("searches names and keywords, ignoring case and word order", () => {
    expect(findEquipment("WEDGE", null)).toEqual(["floor-monitor"]);
    expect(findEquipment("mic vocal", null)).toEqual(["vocal-mic", "straight-mic"]);
    expect(findEquipment("cajon", null)).toEqual(["cajon"]);
    expect(findEquipment("tuba", null)).toEqual([]);
  });
});
