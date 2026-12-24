import { getLabelScale } from "./stageGeometry";
import type { StageSize } from "./stagePlot";

export const stageFontFamily = "system-ui, 'Segoe UI', Roboto, sans-serif";
export const stageLetterSpacing = 0.18;
export const labelFontSize = 18;
export const labelMaxLength = 40;

const labelMargin = 4;
let measuringContext: CanvasRenderingContext2D | null = null;

function measureLabel(label: string) {
  measuringContext ??= document.createElement("canvas").getContext("2d");
  if (!measuringContext) return 0;

  measuringContext.font = `${labelFontSize}px ${stageFontFamily}`;
  return measuringContext.measureText(label).width + label.length * stageLetterSpacing;
}

// Centers the label under its equipment, shifting it sideways to stay on the stage.
export function getLabelX(label: string, x: number, stage: StageSize) {
  const min = (labelMargin + measureLabel(label) / 2) * getLabelScale(stage);
  const max = stage.width - min;

  return min > max ? (min + max) / 2 : Math.min(max, Math.max(min, x));
}
