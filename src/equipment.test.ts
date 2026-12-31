import { describe, expect, it } from "vitest";
import { equipment, equipmentCategories, equipmentKinds, findEquipment, getItemName, getNextCharacter, peopleKinds, type StageItem } from "./equipment";

describe("findEquipment", () => {
  it("returns all the gear, without the people, when there is no search or category", () => {
    const gear = findEquipment("  ", null);
    expect(gear.length + peopleKinds.length).toBe(equipmentKinds.length);
    expect(gear.filter((kind) => peopleKinds.includes(kind))).toEqual([]);
  });

  it("finds people by searching", () => {
    expect(findEquipment("singer", null)).toContain("singer");
  });

  it("filters by category", () => {
    expect(findEquipment("", "amps")).toEqual(["guitar-amp", "guitar-stack", "bass-amp"]);
    expect(findEquipment("", "drums")).toEqual([
      "drum-kit",
      "jazz-kit",
      "metal-kit",
      "electronic-drum-kit",
      "sampling-pad",
      "hand-pad",
    ]);
    expect(findEquipment("", "percussion")).toEqual([
      "cajon",
      "congas",
      "bongos",
      "darbuka",
      "bendir",
      "frame-drum",
      "tabla",
      "udu",
      "timbales",
      "rototoms",
      "timpani",
      "marimba",
      "vibraphone",
      "xylophone",
      "glockenspiel",
      "tubular-bells",
      "gong",
      "tambourine",
      "maracas",
      "cabasa",
      "guiro",
      "cowbell",
      "wood-block",
      "triangle",
      "castanets",
    ]);
    expect(findEquipment("", "bass")).toEqual([
      "bass-guitar",
      "j-style-bass",
      "mm-style-bass",
      "winged-bass",
      "horned-bass",
      "violin-bass",
      "five-string-bass",
      "double-bass",
    ]);
  });

  it("lists everything in the order of the categories", () => {
    const order = equipmentCategories.map(({ id }) => id);
    const places = findEquipment("", null).map((kind) => order.indexOf(equipment[kind].category));
    expect(places).toEqual([...places].sort((a, b) => a - b));
  });

  it("searches names and keywords, ignoring case and word order", () => {
    expect(findEquipment("WEDGE", null)).toEqual(["floor-monitor"]);
    expect(findEquipment("mic vocal", null)).toEqual(["vocal-mic", "straight-mic", "wireless-mic"]);
    expect(findEquipment("cajon", null)).toEqual(["cajon"]);
    expect(findEquipment("tuba", null)).toEqual([]);
  });

  it("finds guitars and basses by the names that players use", () => {
    expect(findEquipment("telecaster", null)).toEqual(["t-style-guitar"]);
    expect(findEquipment("les paul", null)).toEqual(["single-cut-guitar"]);
    expect(findEquipment("stratocaster", null)).toEqual(["electric-guitar"]);
    expect(findEquipment("explorer", null)).toEqual(["angular-guitar"]);
    expect(findEquipment("gretsch", null)).toEqual(["hollow-body-guitar"]);
    expect(findEquipment("flying v", null)).toEqual(["v-guitar"]);
    expect(findEquipment("nylon", null)).toEqual(["classical-guitar"]);
    expect(findEquipment("jazz bass", null)).toContain("j-style-bass");
    expect(findEquipment("stingray", null)).toEqual(["mm-style-bass"]);
    expect(findEquipment("thunderbird", null)).toEqual(["winged-bass"]);
    expect(findEquipment("rickenbacker", null)).toEqual(["horned-bass"]);
  });

  it("finds the drums by their style and by the names of the pads", () => {
    expect(findEquipment("bebop", null)).toEqual(["jazz-kit"]);
    expect(findEquipment("double kick", null)).toEqual(["metal-kit"]);
    expect(findEquipment("spd-sx", null)).toEqual(["sampling-pad"]);
    expect(findEquipment("handsonic", null)).toEqual(["hand-pad"]);
  });

  it("finds the keys by the names that players use", () => {
    expect(findEquipment("odyssey", null)).toEqual(["slider-synth"]);
    expect(findEquipment("ms-20", null)).toEqual(["patch-synth"]);
    expect(findEquipment("moog", null)).toEqual(["semi-modular-synth", "vintage-mono-synth", "theremin"]);
    expect(findEquipment("juno", null)).toEqual(["eighties-poly-synth"]);
    expect(findEquipment("jupiter", null)).toEqual(["classic-poly-synth"]);
    expect(findEquipment("prophet", null)).toEqual(["wooden-poly-synth"]);
    expect(findEquipment("dx7", null)).toEqual(["digital-synth"]);
    expect(findEquipment("hammond", null)).toEqual(["drawbar-organ"]);
    expect(findEquipment("rhodes", null)).toEqual(["electric-piano"]);
  });

  it("finds the percussion by its other names", () => {
    expect(findEquipment("toubeleki", null)).toEqual(["darbuka"]);
    expect(findEquipment("kettledrums", null)).toEqual(["timpani"]);
    expect(findEquipment("vibes", null)).toEqual(["vibraphone"]);
    expect(findEquipment("shaker", null)).toEqual(["tambourine", "maracas", "cabasa"]);
    expect(findEquipment("salsa", null)).toEqual(["timbales"]);
  });
});

describe("getNextCharacter", () => {
  const add = (character?: StageItem["character"]): StageItem => ({
    id: crypto.randomUUID(), kind: "singer", x: 0, y: 0, label: "", character,
  });

  it("chooses who is on the stage the least", () => {
    expect(getNextCharacter([])).toBe("ruby");
    expect(getNextCharacter([add("ruby"), add("mei"), add()])).toBe("zola");
    const everyone = (["ruby", "zola", "mei", "finn", "malik", "kenji"] as const).map(add);
    expect(getNextCharacter(everyone)).toBe("ruby");
    expect(getNextCharacter([...everyone, add("ruby")])).toBe("zola");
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
