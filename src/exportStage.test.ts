import { describe, expect, it } from "vitest";
import { getFileName } from "./exportStage";

describe("getFileName", () => {
  it.each([
    ["", "stage-plot.png"],
    ["  ", "stage-plot.png"],
    ["../..", "stage-plot.png"],
    ["Summer tour 2027", "Summer tour 2027.png"],
    ["AC/DC: live?", "AC DC live.png"],
    ["Καλοκαίρι", "Καλοκαίρι.png"],
  ])("turns %j into %j", (name, fileName) => {
    expect(getFileName(name, "png")).toBe(fileName);
  });

  it("ends with the type of the file", () => {
    expect(getFileName("Tour", "pdf")).toBe("Tour.pdf");
  });
});
