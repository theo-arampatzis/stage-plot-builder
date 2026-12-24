/** Length of the image's longest side in pixels. */
const exportSize = 2400;

function createExportSvg(stage: SVGSVGElement, width: number, height: number) {
  const svg = stage.cloneNode(true) as SVGSVGElement;
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  for (const part of svg.querySelectorAll(".stage-grid, .selection-handles")) part.remove();
  // Page styles don't reach the exported image, so set the caption colors here.
  for (const caption of svg.querySelectorAll(".stage-caption")) {
    caption.setAttribute("fill", "#111827");
  }

  return new XMLSerializer().serializeToString(svg);
}

export async function downloadStagePng(stage: SVGSVGElement) {
  const viewBox = stage.viewBox.baseVal;
  const scale = exportSize / Math.max(viewBox.width, viewBox.height);
  const width = Math.round(viewBox.width * scale);
  const height = Math.round(viewBox.height * scale);
  const svgUrl = URL.createObjectURL(
    new Blob([createExportSvg(stage, width, height)], { type: "image/svg+xml" }),
  );

  try {
    const image = new Image();
    image.src = svgUrl;
    await image.decode();

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas is not available");

    context.fillStyle = "#fff";
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);

    const png = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!png) throw new Error("The PNG could not be created");

    const link = document.createElement("a");
    link.href = URL.createObjectURL(png);
    link.download = "stage-plot.png";
    link.click();
    // Give the browser time to start the download before releasing the file.
    setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}
