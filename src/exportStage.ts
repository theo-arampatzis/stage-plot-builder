import { addChannelList } from "./exportChannels";
import { addText } from "./exportText";
import { getStageViewBox, getTextScale } from "./stageGeometry";
import { stageFontFamily } from "./stageLabel";
import type { StagePlot } from "./stagePlot";

/** Length in pixels of the longest side of the stage picture. The channel list adds to it. */
const exportSize = 2400;

const titleSize = 30;
const titleSpace = 45;

/** Turns the plot's name into a file name that every system accepts. */
export function getFileName(name: string, extension: "png" | "pdf") {
  const safeName = name
    .replace(/[\p{Cc}\\/:*?"<>|]+/gu, " ")
    .replace(/\s+/g, " ")
    .replace(/^[. ]+|[. ]+$/g, "");
  return `${safeName || "stage-plot"}.${extension}`;
}

export function createSvg({ width, height }: { width: number; height: number }) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("font-family", stageFontFamily);
  return svg;
}

/** Adds the plot's name above the picture, in extra space at the top. */
export function addTitle(svg: SVGSVGElement, name: string, scale: number) {
  const title = name.trim();
  if (!title) return;

  const { x, y, width, height } = svg.viewBox.baseVal;
  const space = titleSpace * scale;
  svg.setAttribute("viewBox", `${x} ${y - space} ${width} ${height + space}`);

  addText(svg, title, {
    x: x + width / 2,
    y: y + 5 * scale,
    size: titleSize * scale,
    maxWidth: width - 40 * scale,
    weight: 600,
    anchor: "middle",
  });
}

export function hasChannelList({ channels, channelsHidden }: StagePlot) {
  return channels.length > 0 && !channelsHidden;
}

/** Copies the stage from the screen, without the grid and the selection, and adds the name. */
export function createStageSvg(stage: SVGSVGElement, plot: StagePlot) {
  const svg = stage.cloneNode(true) as SVGSVGElement;
  // The whole stage, however far the screen is zoomed in.
  const view = getStageViewBox(plot);
  svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.width} ${view.height}`);
  addTitle(svg, plot.name, getTextScale(plot.stage));
  for (const part of svg.querySelectorAll(".stage-grid, .group-area, .selection-frame")) part.remove();
  // Page styles don't reach the exported image, so set the caption colors here.
  for (const caption of svg.querySelectorAll(".stage-caption")) {
    caption.setAttribute("fill", "#111827");
  }
  return svg;
}

export async function renderSvg(
  svg: SVGSVGElement,
  { width, height }: { width: number; height: number },
  type: "image/png" | "image/jpeg",
) {
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  const source = new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(new Blob([source], { type: "image/svg+xml" }));

  try {
    const image = new Image();
    image.src = url;
    await image.decode();

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas is not available");

    context.fillStyle = "#fff";
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);

    const picture = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.92));
    if (!picture) throw new Error("The picture could not be created");
    return picture;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function downloadFile(file: Blob, name: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = name;
  link.click();
  // Give the browser time to start the download before releasing the file.
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}

export async function downloadStagePng(stage: SVGSVGElement, plot: StagePlot) {
  const svg = createStageSvg(stage, plot);
  const scale = exportSize / Math.max(svg.viewBox.baseVal.width, svg.viewBox.baseVal.height);
  if (hasChannelList(plot)) addChannelList(svg, plot, { scale: getTextScale(plot.stage) });

  const { width, height } = svg.viewBox.baseVal;
  const size = { width: Math.round(width * scale), height: Math.round(height * scale) };
  downloadFile(await renderSvg(svg, size, "image/png"), getFileName(plot.name, "png"));
}
