import { clampAxis, type StagePosition } from "./stageGeometry";

type Size = { width: number; height: number };
type Area = StagePosition & Size;

/** What part of the stage is on the screen: 1 shows all of it, around the point x, y. */
export type StageView = StagePosition & { zoom: number };

export const zoomLimits = { min: 1, max: 6 };

export function limitZoom(zoom: number) {
  return Math.min(zoomLimits.max, Math.max(zoomLimits.min, zoom));
}

/** Stage centimetres per screen pixel. */
function getPixel(whole: Area, screen: Size, zoom: number) {
  return Math.max(whole.width / screen.width, whole.height / screen.height) / zoom;
}

/** Moves the view by a distance in screen pixels. */
export function scrollView(whole: Area, screen: Size, view: StageView, { x, y }: StagePosition) {
  const { center } = getVisibleArea(whole, screen, view);
  return getViewWithPoint(whole, screen, view.zoom, center, { x: -x, y: -y });
}

/** The area to show, which fills the screen and never moves past the edges of the whole view. */
export function getVisibleArea(whole: Area, screen: Size, view: StageView) {
  const pixel = getPixel(whole, screen, view.zoom);
  const width = screen.width * pixel;
  const height = screen.height * pixel;
  const center = {
    x: clampAxis(view.x, whole.x + width / 2, whole.x + whole.width - width / 2),
    y: clampAxis(view.y, whole.y + height / 2, whole.y + whole.height - height / 2),
  };

  return { x: center.x - width / 2, y: center.y - height / 2, width, height, center, pixel };
}

/** The view that puts a point of the stage at an offset, in pixels, from the screen's middle. */
export function getViewWithPoint(
  whole: Area,
  screen: Size,
  zoom: number,
  point: StagePosition,
  offset: StagePosition,
): StageView {
  const pixel = getPixel(whole, screen, zoom);
  const view = { zoom, x: point.x - offset.x * pixel, y: point.y - offset.y * pixel };
  // Storing the limited position lets the stage move back at once after reaching an edge.
  return { zoom, ...getVisibleArea(whole, screen, view).center };
}
