import { describe, expect, it } from "vitest";
import { createPdf, type PdfPage } from "./pdf";

const page: PdfPage = {
  jpeg: new Uint8Array([0xff, 0xd8, 0xff, 0xd9]),
  pixels: { width: 10, height: 20 },
  paper: { width: 210, height: 297 },
};

describe("createPdf", () => {
  it("points to the start of every object", async () => {
    const pdf = createPdf([page, page], "Tour");
    // One character for every byte, so positions in the text match the file.
    const bytes = new Uint8Array(await pdf.arrayBuffer());
    const text = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");
    const table = Number(/startxref\n(\d+)/.exec(text)![1]);
    expect(text.slice(table, table + 9)).toBe("xref\n0 10");

    const offsets = [...text.slice(table).matchAll(/(\d{10}) 00000 n /g)];
    expect(offsets).toHaveLength(9);
    offsets.forEach(([, offset], index) => {
      expect(text.slice(Number(offset))).toMatch(new RegExp(`^${index + 1} 0 obj\n`));
    });
  });

  it("sets the paper size and a title in any alphabet", async () => {
    const text = await createPdf([page], "Ω!").text();
    expect(text).toContain("/MediaBox [0 0 595.28 841.89]");
    expect(text).toContain("/Title <feff03a90021>");
  });
});
