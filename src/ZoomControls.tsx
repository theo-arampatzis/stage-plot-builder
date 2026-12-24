import Icon from "./Icon";
import { zoomLimits } from "./stageView";
import type { StageViewControls } from "./useStageView";

const zoomStep = 1.5;

export default function ZoomControls({
  zoom,
  zoomBy,
  showAll,
}: Pick<StageViewControls, "zoom" | "zoomBy" | "showAll">) {
  const level = zoom === 1 ? "Fit" : `${Math.round(zoom * 100)}%`;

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
        aria-label={`${level}, show the whole stage`}
        title="Show the whole stage"
        aria-disabled={zoom === 1}
        onClick={showAll}
      >
        {level}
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
