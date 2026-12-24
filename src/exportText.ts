import { stageFontFamily } from "./stageLabel";

type TextOptions = {
  x: number;
  y: number;
  size: number;
  /** Longer text gets smaller to fit. */
  maxWidth: number;
  weight?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
};

function getTextWidth(text: string, size: number, weight: number) {
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return 0;

  context.font = `${weight} ${size}px ${stageFontFamily}`;
  return context.measureText(text).width;
}

/** Adds a line of text to the exported image. */
export function addText(
  svg: SVGSVGElement,
  content: string,
  { x, y, size, maxWidth, weight = 400, fill = "#111827", anchor = "start" }: TextOptions,
) {
  if (!content) return;

  const fit = Math.min(1, maxWidth / getTextWidth(content, size, weight));
  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.textContent = content;
  text.setAttribute("x", String(x));
  text.setAttribute("y", String(y));
  text.setAttribute("text-anchor", anchor);
  text.setAttribute("font-size", String(size * fit));
  text.setAttribute("font-weight", String(weight));
  text.setAttribute("letter-spacing", "0");
  text.setAttribute("fill", fill);
  svg.append(text);
}
