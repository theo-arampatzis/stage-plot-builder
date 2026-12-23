const exportScale = 4;

function createExportSvg(stage: SVGSVGElement, width: number, height: number) {
  const svg = stage.cloneNode(true) as SVGSVGElement;
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  svg.querySelector(".selection-highlight")?.remove();
  // Page styles don't reach the exported image, so set the caption color here.
  svg.querySelector(".stage-caption")?.setAttribute("fill", "#08060d");

  return new XMLSerializer().serializeToString(svg);
}

export async function downloadStagePng(stage: SVGSVGElement) {
  const width = stage.viewBox.baseVal.width * exportScale;
  const height = stage.viewBox.baseVal.height * exportScale;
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
