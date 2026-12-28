import { describe, expect, it } from "vitest";
import { parseMetres } from "./itemSize";

describe("parseMetres", () => {
  it("reads a decimal point, a comma and a unit", () => {
    expect(parseMetres("1.5")).toBe(150);
    expect(parseMetres(" 1,25 m ")).toBe(125);
    expect(parseMetres(".5")).toBe(50);
  });

  it("stays within the limits", () => {
    expect(parseMetres("0")).toBe(10);
    expect(parseMetres("400")).toBe(1200);
  });

  it("refuses anything else", () => {
    for (const text of ["", "wide", "-2", "1.2.3", "1e3"]) expect(parseMetres(text)).toBeNull();
  });
});
