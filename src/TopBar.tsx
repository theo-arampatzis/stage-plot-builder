import DownloadMenu, { type DownloadFormat } from "./DownloadMenu";
import { finishOnEnter } from "./finishOnEnter";
import Icon from "./Icon";
import { plotNameMaxLength } from "./stagePlot";

type TopBarProps = {
  plotName: string;
  isPanelOpen: boolean;
  isGridOn: boolean;
  isExporting: boolean;
  canUndo: boolean;
  canRedo: boolean;
  canClear: boolean;
  onRenamePlot: (name: string) => void;
  onRenamePlotEnd: () => void;
  onOpenPlots: () => void;
  onTogglePanel: () => void;
  onToggleGrid: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onClear: () => void;
  onExport: (format: DownloadFormat) => void;
};

export default function TopBar({
  plotName,
  isPanelOpen,
  isGridOn,
  isExporting,
  canUndo,
  canRedo,
  canClear,
  onRenamePlot,
  onRenamePlotEnd,
  onOpenPlots,
  onTogglePanel,
  onToggleGrid,
  onUndo,
  onRedo,
  onClear,
  onExport,
}: TopBarProps) {
  return (
    <header className="top-bar">
      <button
        type="button"
        className="icon-button panel-toggle"
        aria-label="Side panel"
        title={isPanelOpen ? "Hide the panel" : "Show the panel"}
        aria-expanded={isPanelOpen}
        aria-controls="side-panel"
        onClick={onTogglePanel}
      >
        <Icon name="panel" />
      </button>
      <h1>Stage Plot Builder</h1>
      <div className="plot-title">
        <button type="button" aria-label="My plots" title="My plots" onClick={onOpenPlots}>
          <Icon name="plots" />
          <span className="plots-text">My plots</span>
        </button>
        <input
          aria-label="Plot name"
          placeholder="Name this plot"
          value={plotName}
          maxLength={plotNameMaxLength}
          onChange={(event) => onRenamePlot(event.currentTarget.value)}
          enterKeyHint="done"
          onKeyDown={finishOnEnter}
          onBlur={onRenamePlotEnd}
        />
      </div>
      <div className="top-bar-actions">
        <button
          type="button"
          className="icon-button"
          aria-label="Grid"
          title={isGridOn ? "Turn off the grid and snapping" : "Turn on the grid and snapping"}
          aria-pressed={isGridOn}
          onClick={onToggleGrid}
        >
          <Icon name="grid" />
        </button>
        <button
          type="button"
          className="icon-button"
          aria-label="Undo"
          title="Undo"
          aria-disabled={!canUndo}
          onClick={onUndo}
        >
          <Icon name="undo" />
        </button>
        <button
          type="button"
          className="icon-button"
          aria-label="Redo"
          title="Redo"
          aria-disabled={!canRedo}
          onClick={onRedo}
        >
          <Icon name="redo" />
        </button>
        <button
          type="button"
          aria-disabled={!canClear}
          onClick={() => {
            if (canClear) onClear();
          }}
        >
          <span>
            Clear<span className="clear-text"> stage</span>
          </span>
        </button>
        <DownloadMenu isBusy={isExporting} onDownload={onExport} />
      </div>
    </header>
  );
}
