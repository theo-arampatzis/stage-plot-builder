import Icon from "./Icon";

type TopBarProps = {
  isPanelOpen: boolean;
  isGridOn: boolean;
  canUndo: boolean;
  canRedo: boolean;
  onTogglePanel: () => void;
  onToggleGrid: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  onExport: () => void;
};

export default function TopBar({
  isPanelOpen,
  isGridOn,
  canUndo,
  canRedo,
  onTogglePanel,
  onToggleGrid,
  onUndo,
  onRedo,
  onReset,
  onExport,
}: TopBarProps) {
  return (
    <header className="top-bar">
      <button
        type="button"
        className="icon-button"
        aria-label="Equipment panel"
        title={isPanelOpen ? "Hide equipment" : "Show equipment"}
        aria-expanded={isPanelOpen}
        aria-controls="equipment-panel"
        onClick={onTogglePanel}
      >
        <Icon name="panel" />
      </button>
      <h1>Stage Plot Builder</h1>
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
          disabled={!canUndo}
          onClick={onUndo}
        >
          <Icon name="undo" />
        </button>
        <button
          type="button"
          className="icon-button"
          aria-label="Redo"
          title="Redo"
          disabled={!canRedo}
          onClick={onRedo}
        >
          <Icon name="redo" />
        </button>
        <button type="button" onClick={onReset}>
          Reset
        </button>
        <button
          type="button"
          className="primary-button"
          aria-label="Download PNG"
          onClick={onExport}
        >
          <Icon name="download" />
          <span>
            <span className="wide-only">Download </span>PNG
          </span>
        </button>
      </div>
    </header>
  );
}
