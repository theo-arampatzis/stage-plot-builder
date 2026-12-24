import { describe, expect, it } from "vitest";
import { getCopyName, plotNameMaxLength } from "./stagePlot";

describe("getCopyName", () => {
  it("names the copy after the original", () => {
    expect(getCopyName("Summer tour")).toBe("Summer tour (copy)");
    expect(getCopyName(" ")).toBe("Untitled plot (copy)");
  });

  it("shortens a long name to fit", () => {
    const name = getCopyName("x".repeat(plotNameMaxLength));
    expect(name).toHaveLength(plotNameMaxLength);
    expect(name.endsWith(" (copy)")).toBe(true);
  });
});
