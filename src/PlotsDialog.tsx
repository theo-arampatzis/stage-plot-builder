import Dialog from "./Dialog";
import { finishOnEnter } from "./finishOnEnter";
import Icon from "./Icon";
import PlotPreview from "./PlotPreview";
import { describePlot, plotNameMaxLength } from "./stagePlot";
import type { SavedPlot } from "./stageStorage";

type PlotsDialogProps = {
  plots: SavedPlot[];
  currentId: string;
  canSave: boolean;
  /** Returns whether the plot was opened. */
  onOpen: (id: string) => boolean;
  onCreateEmpty: () => boolean;
  onShowTemplates: () => void;
  onRename: (id: string, name: string) => void;
  onRenameEnd: () => void;
  onCopy: (id: string) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
};

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });

export default function PlotsDialog({
  plots,
  currentId,
  canSave,
  onOpen,
  onCreateEmpty,
  onShowTemplates,
  onRename,
  onRenameEnd,
  onCopy,
  onDelete,
  onClose,
}: PlotsDialogProps) {
  return (
    <Dialog title="My plots" onClose={onClose}>
      <p className={canSave ? "" : "error-message"}>
        {canSave
          ? "Plots are saved in this browser, on this device."
          : "This browser isn't saving your plots. Its storage may be full or turned off."}
      </p>
      <ul className="plot-list">
        <li className="new-plot">
          <h3>New plot</h3>
          <button
            type="button"
            className="primary-button"
            onClick={() => {
              if (onCreateEmpty()) onClose();
            }}
          >
            <Icon name="add" />
            Empty stage
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onShowTemplates();
            }}
          >
            <Icon name="add" />
            From a template
          </button>
        </li>
        {plots.map(({ id, plot, updatedAt }) => {
          const name = plot.name.trim() || "Untitled plot";
          const isCurrent = id === currentId;
          return (
            <li key={id} className={isCurrent ? "current" : undefined}>
              {isCurrent && <span className="plot-badge">Open now</span>}
              <button
                type="button"
                className="plot-open"
                aria-label={`Open ${name}`}
                aria-current={isCurrent}
                onClick={() => {
                  if (onOpen(id)) onClose();
                }}
              >
                <PlotPreview plot={plot} />
              </button>
              <input
                aria-label={`Name of ${name}`}
                placeholder="Untitled plot"
                value={plot.name}
                maxLength={plotNameMaxLength}
                onChange={(event) => onRename(id, event.currentTarget.value)}
                enterKeyHint="done"
                onKeyDown={finishOnEnter}
                onBlur={onRenameEnd}
              />
              <p>
                {describePlot(plot)}
                <br />
                {updatedAt > 0 ? `Edited ${dateFormat.format(updatedAt)}` : "Not edited yet"}
              </p>
              <div className="plot-actions">
                <button
                  type="button"
                  className="icon-button"
                  aria-label={`Copy ${name}`}
                  title="Copy"
                  onClick={() => onCopy(id)}
                >
                  <Icon name="duplicate" />
                </button>
                <button
                  type="button"
                  className="icon-button"
                  aria-label={`Delete ${name}`}
                  title="Delete"
                  onClick={(event) => {
                    const title = event.currentTarget.closest("dialog")?.querySelector("h2");
                    if (!window.confirm(`Delete "${name}"? This can't be undone.`)) return;
                    onDelete(id);
                    // The button disappears, so keep the keyboard in the window.
                    title?.focus();
                  }}
                >
                  <Icon name="trash" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </Dialog>
  );
}
