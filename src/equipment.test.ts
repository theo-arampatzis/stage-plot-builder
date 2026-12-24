import { describe, expect, it } from "vitest";
import { equipmentKinds, findEquipment, getItemName } from "./equipment";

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

describe("getItemName", () => {
  const mic = { id: "mic", kind: "vocal-mic", x: 0, y: 0 } as const;

  it("adds the kind of equipment only when the label doesn't say it", () => {
    expect(getItemName({ ...mic, label: "Lead vocal" })).toBe("Lead vocal, Vocal mic");
    expect(getItemName({ ...mic, label: "Vocal mic" })).toBe("Vocal mic");
    expect(getItemName({ ...mic, label: " " })).toBe("Vocal mic");
  });
});
