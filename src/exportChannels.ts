import { getChannelName, type Channel } from "./channels";
import { addText } from "./exportText";
import type { StagePlot } from "./stagePlot";

// Centimetres on an 8 × 5 m stage. Larger stages get larger text, like their captions.
const margin = 50;
const columnGap = 40;
const headingSpace = 44;
const rowHeight = 32;
const notesHeight = 19;
const bottomSpace = 30;
const numberWidth = 32;

export const smallestTextSize = 14;

type ChannelListOptions = {
  scale: number;
  /** Which channels to list, counted from 0. The whole list without it. */
  range?: { start: number; end: number };
  /** Space for the rows, before scaling. */
  maxHeight?: number;
};

function getRowHeight({ notes }: Channel) {
  return rowHeight + (notes.trim() ? notesHeight : 0);
}

function getHeight(channels: Channel[]) {
  return channels.reduce((height, channel) => height + getRowHeight(channel), 0);
}

/** How many channels from the start fit in a column. At least one, so every page has some. */
function countFitting(channels: Channel[], maxHeight: number) {
  let height = 0;
  const tooMany = channels.findIndex((channel) => (height += getRowHeight(channel)) > maxHeight);
  return tooMany === -1 ? channels.length : Math.max(1, tooMany);
}

/** Two equal columns, or a full first column when equal ones would be too long. */
function getFirstColumnLength(channels: Channel[], maxHeight: number) {
  const half = Math.ceil(channels.length / 2);
  const fits =
    getHeight(channels.slice(0, half)) <= maxHeight && getHeight(channels.slice(half)) <= maxHeight;
  return fits ? half : countFitting(channels, maxHeight);
}

/** Divides the channels over pages with two columns each. */
export function getChannelPages(channels: Channel[], pageHeight: number) {
  const maxHeight = pageHeight - headingSpace - bottomSpace;
  const ranges: { start: number; end: number }[] = [];
  for (let start = 0; start < channels.length; ) {
    const second = start + countFitting(channels.slice(start), maxHeight);
    const end = second + (second < channels.length ? countFitting(channels.slice(second), maxHeight) : 0);
    ranges.push({ start, end });
    start = end;
  }
  return { ranges, maxHeight };
}

/** Lists the channels below the picture, in extra space at the bottom. */
export function addChannelList(
  svg: SVGSVGElement,
  { channels: allChannels, items }: StagePlot,
  { scale, range, maxHeight = Infinity }: ChannelListOptions,
) {
  const start = range?.start ?? 0;
  const channels = allChannels.slice(start, range?.end);
  const { x, y, width, height } = svg.viewBox.baseVal;
  const left = x + margin * scale;
  const innerWidth = width - margin * 2 * scale;
  const hasTwoColumns = innerWidth >= 600 * scale && channels.length > 1;
  const columnWidth = hasTwoColumns ? (innerWidth - columnGap * scale) / 2 : innerWidth;
  const firstLength = hasTwoColumns ? getFirstColumnLength(channels, maxHeight) : channels.length;
  const top = y + height;

  addText(svg, start > 0 ? "Channel list, continued" : "Channel list", {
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

    const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    line.setAttribute("d", `M${rowLeft} ${rowTop}h${columnWidth}`);
    line.setAttribute("stroke", "#cbd5e1");
    line.setAttribute("stroke-width", String(scale));
    svg.append(line);

    addText(svg, String(start + index + 1), {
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
    addText(svg, channel.notes.trim(), {
      x: nameLeft,
      y: baseline + notesHeight * scale,
      size: smallestTextSize * scale,
      maxWidth: textWidth,
      fill: "#4b5563",
    });

    rowTop += getRowHeight(channel) * scale;
    bottom = Math.max(bottom, rowTop);
  });

  svg.setAttribute("viewBox", `${x} ${y} ${width} ${bottom - y + bottomSpace * scale}`);
}
