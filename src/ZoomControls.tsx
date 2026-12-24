import Icon from "./Icon";
import { zoomLimits } from "./stageView";
import type { StageViewControls } from "./useStageView";

const zoomStep = 1.5;

export default function ZoomControls({
  zoom,
  zoomBy,
  showAll,
}: Pick<StageViewControls, "zoom" | "zoomBy" | "showAll">) {
  return (
    <div className="zoom-controls" role="group" aria-label="Zoom">
      <button
        type="button"
        className="icon-button"
        aria-label="Zoom out"
        title="Zoom out"
        aria-disabled={zoom === zoomLimits.min}
        onClick={() => zoomBy(1 / zoomStep)}
      >
        <Icon name="minus" />
      </button>
      <button
        type="button"
        className="zoom-level"
        aria-label={`Show the whole stage (now ${Math.round(zoom * 100)}%)`}
        title="Show the whole stage"
        aria-disabled={zoom === 1}
        onClick={showAll}
      >
        {zoom === 1 ? "Fit" : `${Math.round(zoom * 100)}%`}
      </button>
      <button
        type="button"
        className="icon-button"
        aria-label="Zoom in"
        title="Zoom in"
        aria-disabled={zoom === zoomLimits.max}
        onClick={() => zoomBy(zoomStep)}
      >
        <Icon name="add" />
      </button>
    </div>
  );
}
