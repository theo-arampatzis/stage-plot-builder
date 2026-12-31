import { describe, expect, it } from "vitest";
import {
  addChannel,
  createChannels,
  editChannel,
  getChannelName,
  moveChannel,
  removeChannel,
} from "./channels";
import type { EquipmentKind, StageItem } from "./equipment";
import { addItem, duplicateItems, removeItems } from "./stageEditing";
import { emptyPlot, type StagePlot } from "./stagePlot";

function itemOf(id: string, kind: EquipmentKind, label = id): StageItem {
  return { id, kind, x: 300, y: 250, label };
}

function plotOf(...items: StageItem[]): StagePlot {
  return { ...emptyPlot, items, channels: createChannels(items) };
}

function namesOf({ channels, items }: StagePlot) {
  return channels.map((channel) => getChannelName(channel, items));
}

describe("channel list", () => {
  it("lists a band in the usual order, wherever its items come from", () => {
    const band = plotOf(
      itemOf("Lead vocal", "singer"),
      itemOf("Guitar amp", "guitar-amp"),
      itemOf("Bass amp", "bass-amp"),
      itemOf("Drum kit", "drum-kit"),
    );
    expect(namesOf(band)).toEqual([
      "Kick",
      "Snare",
      "Hi-hat",
      "Tom 1",
      "Tom 2",
      "Floor tom",
      "Overhead L",
      "Overhead R",
      "Bass amp",
      "Guitar amp",
      "Lead vocal",
    ]);
  });

  it("gives each drum kit the channels it needs", () => {
    expect(namesOf(plotOf(itemOf("Jazz kit", "jazz-kit")))).toEqual(["Kick", "Snare", "Overhead L", "Overhead R"]);
    expect(namesOf(plotOf(itemOf("Metal kit", "metal-kit")))).toEqual([
      "Kick L",
      "Kick R",
      "Snare",
      "Hi-hat",
      "Tom 1",
      "Tom 2",
      "Tom 3",
      "Floor tom",
      "Overhead L",
      "Overhead R",
    ]);
    expect(namesOf(plotOf(itemOf("Pad", "sampling-pad")))).toEqual(["Pad L", "Pad R"]);
  });

  it("gives percussion one channel, or two for a pair of drums and a wide instrument", () => {
    const plot = plotOf(itemOf("Bongos", "bongos"), itemOf("Tabla", "tabla"), itemOf("Marimba", "marimba"));
    expect(namesOf(plot)).toEqual(["Bongos", "Tabla L", "Tabla R", "Marimba L", "Marimba R"]);
    expect(plot.channels.map(({ connection }) => connection)).toEqual([
      "Instrument mic",
      "Instrument mic",
      "Instrument mic",
      "Condenser, 48V",
      "Condenser, 48V",
    ]);
  });

  it("gives a synth one channel, or two when it plays in stereo", () => {
    const plot = plotOf(itemOf("Bass synth", "vintage-mono-synth"), itemOf("Pads", "eighties-poly-synth"));
    expect(namesOf(plot)).toEqual(["Bass synth", "Pads L", "Pads R"]);
    expect(plot.channels.every(({ connection }) => connection === "DI box")).toBe(true);
  });

  it("adds a new item's channels after the others of its sort", () => {
    const plot = plotOf(itemOf("Voice", "vocal-mic"), itemOf("Amp", "guitar-amp"));
    const withKeys = addItem(plot, itemOf("Keys", "stage-keyboard"));
    expect(namesOf(withKeys)).toEqual(["Amp", "Keys L", "Keys R", "Voice"]);
  });

  it("keeps the user's own order when an item is added", () => {
    const plot = plotOf(itemOf("Amp", "guitar-amp"), itemOf("Voice", "vocal-mic"));
    const reordered = moveChannel(plot, "Voice:0", 0);
    const added = addItem(reordered, itemOf("Voice 2", "straight-mic"));
    expect(namesOf(added)).toEqual(["Voice", "Amp", "Voice 2"]);
  });

  it("lists strings and winds after the keys, and before the vocals", () => {
    const plot = plotOf(
      itemOf("Voice", "vocal-mic"),
      itemOf("Sax", "saxophone"),
      itemOf("Accordion", "accordion"),
      itemOf("Violin", "violin"),
      itemOf("Bouzouki", "bouzouki"),
    );
    expect(namesOf(plot)).toEqual([
      "Bouzouki",
      "Accordion keys",
      "Accordion bass",
      "Violin",
      "Sax",
      "Voice",
    ]);
  });

  it("adds nothing for equipment that needs no channel", () => {
    const plot = plotOf(
      itemOf("Monitor", "floor-monitor"),
      itemOf("Guitar 1", "electric-guitar"),
      itemOf("Guitar 2", "single-cut-guitar"),
    );
    expect(plot.channels).toEqual([]);
  });

  it("gives a wireless mic a channel, but not an in-ear pack, which only receives", () => {
    const plot = plotOf(itemOf("Ears", "in-ear-pack"), itemOf("Lead vocal", "wireless-mic"));
    expect(namesOf(plot)).toEqual(["Lead vocal"]);
    expect(plot.channels[0].connection).toBe("Wireless mic");
  });

  it("removes the channels of a removed item, but not the user's own", () => {
    const plot = addChannel(plotOf(itemOf("Amp", "guitar-amp"), itemOf("Kit", "drum-kit")), "click");
    const named = editChannel(plot, "click", "name", "Click track");
    expect(namesOf(removeItems(named, ["Kit"]))).toEqual(["Amp", "Click track"]);
  });

  it("copies the edited channels of a duplicated item", () => {
    const plot = editChannel(plotOf(itemOf("Voice", "vocal-mic")), "Voice:0", "notes", "Own mic");
    const { channels } = duplicateItems(plot, new Map([["Voice", "copy"]]));
    expect(channels.map(({ id, itemId, notes }) => [id, itemId, notes])).toEqual([
      ["Voice:0", "Voice", "Own mic"],
      ["copy:0", "copy", "Own mic"],
    ]);
  });

  it("follows the item's label until the channel gets its own name", () => {
    const plot = plotOf(itemOf("Maria", "vocal-mic"));
    expect(namesOf(plot)).toEqual(["Maria"]);
    const named = editChannel(plot, "Maria:0", "name", "Lead");
    expect(namesOf(named)).toEqual(["Lead"]);
    expect(namesOf(editChannel(named, "Maria:0", "name", " "))).toEqual(["Maria"]);
  });

  it("uses the equipment's name for an item with an empty label", () => {
    expect(namesOf(plotOf(itemOf("amp", "guitar-amp", " ")))).toEqual(["Guitar amp"]);
  });

  it("moves and removes channels, staying inside the list", () => {
    const plot = plotOf(itemOf("a", "vocal-mic"), itemOf("b", "vocal-mic"), itemOf("c", "vocal-mic"));
    expect(namesOf(moveChannel(plot, "a:0", 1))).toEqual(["b", "a", "c"]);
    expect(namesOf(moveChannel(plot, "a:0", 9))).toEqual(["b", "c", "a"]);
    expect(namesOf(moveChannel(plot, "c:0", -1))).toEqual(["c", "a", "b"]);
    expect(namesOf(removeChannel(plot, "b:0"))).toEqual(["a", "c"]);
  });
});
