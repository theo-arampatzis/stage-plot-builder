import { addChannelList, getChannelPages, smallestTextSize } from "./exportChannels";
import {
  addTitle,
  createStageSvg,
  createSvg,
  downloadFile,
  getFileName,
  hasChannelList,
  renderSvg,
} from "./exportStage";
import { addText } from "./exportText";
import { createPdf, type PdfPage } from "./pdf";
import { getTextScale } from "./stageGeometry";
import type { StagePlot } from "./stagePlot";

type Size = { width: number; height: number };

// A4 paper, in millimetres.
const upright: Size = { width: 210, height: 297 };
const sideways: Size = { width: 297, height: 210 };
const margin = 10;
const footerSpace = 8;

/** Smaller text than this, in millimetres, is hard to read on paper. */
const minTextSize = 2.6;

/** Width of a page with only channels, in the units of an 8 × 5 m stage. */
const listWidth = 900;

/** Space between the plot's name and the list on such a page. */
const titleGap = 30;

const pixelsPerMillimetre = 300 / 25.4;

/** How many millimetres of paper one unit of the picture gets. */
function getFit({ width, height }: Size, paper: Size) {
  return Math.min(
    (paper.width - margin * 2) / width,
    (paper.height - margin * 2 - footerSpace) / height,
  );
}

/** Puts a picture on paper, as large as possible. */
function createPage(picture: SVGSVGElement, paper: Size, place: "top" | "middle") {
  const page = createSvg(paper);
  const { width, height } = picture.viewBox.baseVal;
  const fit = getFit({ width, height }, paper);
  const space = paper.height - margin * 2 - footerSpace - height * fit;
  picture.setAttribute("x", String((paper.width - width * fit) / 2));
  picture.setAttribute("y", String(margin + (place === "middle" ? space / 2 : 0)));
  picture.setAttribute("width", String(width * fit));
  picture.setAttribute("height", String(height * fit));
  page.append(picture);
  return { svg: page, paper };
}

function createPages(stage: SVGSVGElement, plot: StagePlot) {
  const scale = getTextScale(plot.stage);
  const stageSvg = createStageSvg(stage, plot);
  const isListed = hasChannelList(plot);

  if (isListed) {
    const combined = stageSvg.cloneNode(true) as SVGSVGElement;
    addChannelList(combined, plot, { scale });
    const textSize = smallestTextSize * scale * getFit(combined.viewBox.baseVal, upright);
    if (textSize >= minTextSize) return [createPage(combined, upright, "top")];
  }

  const { baseVal } = stageSvg.viewBox;
  const paper = getFit(baseVal, sideways) >= getFit(baseVal, upright) ? sideways : upright;
  const pages = [createPage(stageSvg, paper, "middle")];
  if (!isListed) return pages;

  const fit = (upright.width - margin * 2) / listWidth;
  const start = createSvg({ width: listWidth, height: plot.name.trim() ? titleGap : 0 });
  addTitle(start, plot.name, 1);
  const pageHeight = (upright.height - margin * 2 - footerSpace) / fit;
  const { ranges, maxHeight } = getChannelPages(
    plot.channels,
    pageHeight - start.viewBox.baseVal.height,
  );
  for (const range of ranges) {
    const list = start.cloneNode(true) as SVGSVGElement;
    addChannelList(list, plot, { scale: 1, range, maxHeight });
    pages.push(createPage(list, upright, "top"));
  }
  return pages;
}

export async function downloadStagePdf(stage: SVGSVGElement, plot: StagePlot) {
  const pages = createPages(stage, plot);
  const pictures: PdfPage[] = [];

  // One at a time, because phones have little memory for large pictures.
  for (const [index, { svg, paper }] of pages.entries()) {
    if (pages.length > 1) {
      addText(svg, `Page ${index + 1} of ${pages.length}`, {
        x: paper.width - margin,
        y: paper.height - margin,
        size: 3.2,
        maxWidth: 60,
        anchor: "end",
        fill: "#4b5563",
      });
    }
    const pixels = {
      width: Math.round(paper.width * pixelsPerMillimetre),
      height: Math.round(paper.height * pixelsPerMillimetre),
    };
    const jpeg = await renderSvg(svg, pixels, "image/jpeg");
    pictures.push({ jpeg: new Uint8Array(await jpeg.arrayBuffer()), pixels, paper });
  }

  const title = plot.name.trim() || "Stage plot";
  downloadFile(createPdf(pictures, title), getFileName(plot.name, "pdf"));
}
