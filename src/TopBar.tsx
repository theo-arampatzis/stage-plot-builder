type TopBarProps = {
  isPanelOpen: boolean;
  canUndo: boolean;
  canRedo: boolean;
  onTogglePanel: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  onExport: () => void;
};

const iconPaths = {
  panel: "M4 5h16v14H4zM9.5 5v14",
  undo: "M9 6L4.5 10.5L9 15M5 10.5h9a5 5 0 0 1 0 10h-3",
  redo: "M15 6l4.5 4.5L15 15M19 10.5h-9a5 5 0 0 0 0 10h3",
  download: "M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14",
};

function Icon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  );
}

export default function TopBar({
  isPanelOpen,
  canUndo,
  canRedo,
  onTogglePanel,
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
