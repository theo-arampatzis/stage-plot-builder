export type PdfPage = {
  /** A JPEG picture that fills the page. */
  jpeg: Uint8Array<ArrayBuffer>;
  pixels: { width: number; height: number };
  /** Paper size in millimetres. */
  paper: { width: number; height: number };
};

const pointsPerMillimetre = 72 / 25.4;

/** PDF text in UTF-16, which covers every alphabet. */
function encodeText(text: string) {
  const units = Array.from({ length: text.length }, (_, index) => text.charCodeAt(index));
  return `<${[0xfeff, ...units].map((unit) => unit.toString(16).padStart(4, "0")).join("")}>`;
}

/** Writes a PDF file with one picture on each page. */
export function createPdf(pages: PdfPage[], title: string) {
  const encoder = new TextEncoder();
  const parts: Uint8Array<ArrayBuffer>[] = [];
  const offsets: number[] = [];
  let length = 0;

  function write(part: string | Uint8Array<ArrayBuffer>) {
    const bytes = typeof part === "string" ? encoder.encode(part) : part;
    parts.push(bytes);
    length += bytes.length;
  }

  function writeObject(...content: (string | Uint8Array<ArrayBuffer>)[]) {
    offsets.push(length);
    write(`${offsets.length} 0 obj\n`);
    content.forEach(write);
    write("\nendobj\n");
  }

  // Objects 1 to 3 describe the document. Every page then has three: itself, its drawing
  // instructions and its picture.
  const getPageNumber = (index: number) => 4 + index * 3;

  write("%PDF-1.4\n");
  // Bytes above 127 tell other programs that this isn't a text file.
  write(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
  writeObject("<< /Type /Catalog /Pages 2 0 R >>");
  const pageList = pages.map((_, index) => `${getPageNumber(index)} 0 R`).join(" ");
  writeObject(`<< /Type /Pages /Kids [${pageList}] /Count ${pages.length} >>`);
  writeObject(`<< /Title ${encodeText(title)} /Creator (Stage Plot Builder) >>`);

  pages.forEach(({ jpeg, pixels, paper }, index) => {
    const number = getPageNumber(index);
    const width = (paper.width * pointsPerMillimetre).toFixed(2);
    const height = (paper.height * pointsPerMillimetre).toFixed(2);
    const drawing = `q ${width} 0 0 ${height} 0 0 cm /Picture Do Q`;

    writeObject(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${width} ${height}] `,
      `/Resources << /XObject << /Picture ${number + 2} 0 R >> >> /Contents ${number + 1} 0 R >>`,
    );
    writeObject(`<< /Length ${drawing.length} >>\nstream\n${drawing}\nendstream`);
    writeObject(
      `<< /Type /XObject /Subtype /Image /Width ${pixels.width} /Height ${pixels.height} `,
      `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\n`,
      "stream\n",
      jpeg,
      "\nendstream",
    );
  });

  const tableStart = length;
  const entries = offsets.map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`);
  write(`xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n${entries.join("")}`);
  write(`trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R /Info 3 0 R >>\n`);
  write(`startxref\n${tableStart}\n%%EOF\n`);

  return new Blob(parts, { type: "application/pdf" });
}
