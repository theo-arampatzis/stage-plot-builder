import DownloadMenu, { type DownloadFormat } from "./DownloadMenu";
import { finishOnEnter } from "./finishOnEnter";
import Icon from "./Icon";
import MoreMenu from "./MoreMenu";
import {
  plotNameMaxLength,
  type AudienceSide,
  type StagePlot,
  type StageSize,
} from "./stagePlot";
import { useTheme } from "./useTheme";

type TopBarProps = {
  plot: StagePlot;
  /** Phones have the panels elsewhere, and a menu for what is only set once in a while. */
  isPhone: boolean;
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
  onResize: (stage: StageSize) => void;
  onToggleAudience: (side: AudienceSide) => void;
  onExport: (format: DownloadFormat) => void;
};

export default function TopBar({
  plot,
  isPhone,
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
  onResize,
  onToggleAudience,
  onExport,
}: TopBarProps) {
  const { theme, toggleTheme } = useTheme();
  const otherTheme = theme === "dark" ? "Light mode" : "Dark mode";

  return (
    <header className="top-bar">
      {!isPhone && (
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
      )}
      <h1>Stage Plot Builder</h1>
      <div className="plot-title">
        <button type="button" aria-label="My plots" title="My plots" onClick={onOpenPlots}>
          <Icon name="plots" />
          <span className="plots-text">My plots</span>
        </button>
        <input
          aria-label="Plot name"
          placeholder="Name this plot"
          value={plot.name}
          maxLength={plotNameMaxLength}
          onChange={(event) => onRenamePlot(event.currentTarget.value)}
          enterKeyHint="done"
          onKeyDown={finishOnEnter}
          onBlur={onRenamePlotEnd}
        />
      </div>
      <div className="top-bar-actions">
        {!isPhone && (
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
        )}
        {!isPhone && (
          <button
            type="button"
            className="icon-button"
            aria-label={otherTheme}
            title={otherTheme}
            onClick={toggleTheme}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
        )}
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
        {!isPhone && (
          <button
            type="button"
            aria-disabled={!canClear}
            onClick={() => {
              if (canClear) onClear();
            }}
          >
            Clear stage
          </button>
        )}
        <DownloadMenu isBusy={isExporting} onDownload={onExport} />
        {isPhone && (
          <MoreMenu
            plot={plot}
            isGridOn={isGridOn}
            theme={theme}
            canClear={canClear}
            onResize={onResize}
            onToggleAudience={onToggleAudience}
            onToggleGrid={onToggleGrid}
            onToggleTheme={toggleTheme}
            onClear={onClear}
          />
        )}
      </div>
    </header>
  );
}
