export const stageFontFamily = "system-ui, 'Segoe UI', Roboto, sans-serif";
export const stageLetterSpacing = 0.18;
export const labelFontSize = 18;
export const labelMaxLength = 40;

let measuringContext: CanvasRenderingContext2D | null = null;

/** The width of a label on an 8 × 5 m stage. */
export function measureLabel(label: string) {
  measuringContext ??= document.createElement("canvas").getContext("2d");
  if (!measuringContext) return 0;

  measuringContext.font = `${labelFontSize}px ${stageFontFamily}`;
  return measuringContext.measureText(label).width + label.length * stageLetterSpacing;
}
