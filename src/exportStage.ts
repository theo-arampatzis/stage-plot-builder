import { getStageViewBox, getTextScale } from "./stageGeometry";
import { stageFontFamily } from "./stageLabel";
import type { StagePlot } from "./stagePlot";

/** Length of the image's longest side in pixels. */
const exportSize = 2400;

const titleSize = 30;
const titleSpace = 45;

/** Turns the plot's name into a file name that every system accepts. */
export function getFileName(name: string) {
  const safeName = name
    .replace(/[\p{Cc}\\/:*?"<>|]+/gu, " ")
    .replace(/\s+/g, " ")
    .replace(/^[. ]+|[. ]+$/g, "");
  return `${safeName || "stage-plot"}.png`;
}

function getTitleWidth(name: string, fontSize: number) {
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return 0;

  context.font = `600 ${fontSize}px ${stageFontFamily}`;
  return context.measureText(name).width;
}

/** Adds the plot's name above the stage, in extra space at the top. */
function addTitle(svg: SVGSVGElement, { name, stage }: StagePlot) {
  const title = name.trim();
  if (!title) return;

  const scale = getTextScale(stage);
  const { x, y, width, height } = svg.viewBox.baseVal;
  const space = titleSpace * scale;
  svg.setAttribute("viewBox", `${x} ${y - space} ${width} ${height + space}`);

  // A long name gets smaller to fit.
  const size = titleSize * scale;
  const fit = Math.min(1, (width - 40 * scale) / getTitleWidth(title, size));
  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.textContent = title;
  text.setAttribute("x", String(x + width / 2));
  text.setAttribute("y", String(y + 5 * scale));
  text.setAttribute("text-anchor", "middle");
  text.setAttribute("font-size", String(size * fit));
  text.setAttribute("font-weight", "600");
  text.setAttribute("letter-spacing", "0");
  text.setAttribute("fill", "#111827");
  svg.append(text);
}

function createExportSvg(stage: SVGSVGElement, plot: StagePlot) {
  const svg = stage.cloneNode(true) as SVGSVGElement;
  // The whole stage, however far the screen is zoomed in.
  const view = getStageViewBox(plot.stage);
  svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.width} ${view.height}`);
  addTitle(svg, plot);
  const { width: viewWidth, height: viewHeight } = svg.viewBox.baseVal;
  const scale = exportSize / Math.max(viewWidth, viewHeight);
  const width = Math.round(viewWidth * scale);
  const height = Math.round(viewHeight * scale);
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  for (const part of svg.querySelectorAll(".stage-grid, .selection-handles")) part.remove();
  // Page styles don't reach the exported image, so set the caption colors here.
  for (const caption of svg.querySelectorAll(".stage-caption")) {
    caption.setAttribute("fill", "#111827");
  }

  return { width, height, source: new XMLSerializer().serializeToString(svg) };
}

export async function downloadStagePng(stage: SVGSVGElement, plot: StagePlot) {
  const { width, height, source } = createExportSvg(stage, plot);
  const svgUrl = URL.createObjectURL(new Blob([source], { type: "image/svg+xml" }));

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
    link.download = getFileName(plot.name);
    link.click();
    // Give the browser time to start the download before releasing the file.
    setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}
