import { describe, expect, it } from "vitest";
import type { Channel } from "./channels";
import { getChannelPages } from "./exportChannels";

function channelsOf(count: number, notes = ""): Channel[] {
  return Array.from({ length: count }, (_, index) => ({
    id: String(index),
    name: "Mic",
    connection: "",
    notes,
  }));
}

describe("getChannelPages", () => {
  it("lists every channel once, in order", () => {
    // 1200 leaves 1126 for the rows: 35 in each column.
    expect(getChannelPages(channelsOf(12), 1200).ranges).toEqual([{ start: 0, end: 12 }]);
    expect(getChannelPages(channelsOf(150), 1200).ranges).toEqual([
      { start: 0, end: 70 },
      { start: 70, end: 140 },
      { start: 140, end: 150 },
    ]);
  });

  it("puts fewer channels on a page when they have notes", () => {
    const [first] = getChannelPages(channelsOf(60, "Own mic"), 1200).ranges;
    expect(first).toEqual({ start: 0, end: 44 });
  });

  it("has no pages without channels", () => {
    expect(getChannelPages([], 1200).ranges).toEqual([]);
  });
});
