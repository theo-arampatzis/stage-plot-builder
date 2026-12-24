import { getChannelName } from "./channels";
import { addText } from "./exportText";
import { getTextScale } from "./stageGeometry";
import type { StagePlot } from "./stagePlot";

// Centimetres on an 8 × 5 m stage. Larger stages get larger text, like their captions.
const margin = 50;
const columnGap = 40;
const headingSpace = 44;
const rowHeight = 32;
const notesHeight = 19;
const bottomSpace = 30;
const numberWidth = 32;

/** Lists the channels below the stage, in extra space at the bottom. */
export function addChannelList(svg: SVGSVGElement, { channels, items, stage }: StagePlot) {
  const scale = getTextScale(stage);
  const { x, y, width, height } = svg.viewBox.baseVal;
  const left = x + margin * scale;
  const innerWidth = width - margin * 2 * scale;
  const hasTwoColumns = innerWidth >= 600 * scale && channels.length > 1;
  const columnWidth = hasTwoColumns ? (innerWidth - columnGap * scale) / 2 : innerWidth;
  const firstLength = hasTwoColumns ? Math.ceil(channels.length / 2) : channels.length;
  const top = y + height;

  addText(svg, "Channel list", {
    x: left,
    y: top + 18 * scale,
    size: 22 * scale,
    maxWidth: innerWidth,
    weight: 600,
  });

  let bottom = top;
  let rowTop = top + headingSpace * scale;
  channels.forEach((channel, index) => {
    if (index === firstLength) rowTop = top + headingSpace * scale;

    const rowLeft = left + (index < firstLength ? 0 : columnWidth + columnGap * scale);
    const nameLeft = rowLeft + numberWidth * scale;
    const textWidth = columnWidth - numberWidth * scale;
    const nameWidth = textWidth * 0.55;
    const baseline = rowTop + 21 * scale;
    const notes = channel.notes.trim();

    const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    line.setAttribute("d", `M${rowLeft} ${rowTop}h${columnWidth}`);
    line.setAttribute("stroke", "#cbd5e1");
    line.setAttribute("stroke-width", String(scale));
    svg.append(line);

    addText(svg, String(index + 1), {
      x: nameLeft - 10 * scale,
      y: baseline,
      size: 16 * scale,
      maxWidth: (numberWidth - 10) * scale,
      anchor: "end",
      fill: "#0f766e",
      weight: 600,
    });
    addText(svg, getChannelName(channel, items), {
      x: nameLeft,
      y: baseline,
      size: 16 * scale,
      maxWidth: nameWidth - 10 * scale,
      weight: 600,
    });
    addText(svg, channel.connection.trim(), {
      x: nameLeft + nameWidth,
      y: baseline,
      size: 15 * scale,
      maxWidth: textWidth - nameWidth,
    });
    addText(svg, notes, {
      x: nameLeft,
      y: baseline + notesHeight * scale,
      size: 14 * scale,
      maxWidth: textWidth,
      fill: "#4b5563",
    });

    rowTop += (rowHeight + (notes ? notesHeight : 0)) * scale;
    bottom = Math.max(bottom, rowTop);
  });

  svg.setAttribute("viewBox", `${x} ${y} ${width} ${bottom - y + bottomSpace * scale}`);
}
