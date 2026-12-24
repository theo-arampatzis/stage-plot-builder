import { useEffect, useRef } from "react";
import Icon from "./Icon";
import PlotPreview from "./PlotPreview";
import { emptyPlot, plotNameMaxLength, samplePlot, type StagePlot } from "./stagePlot";
import type { SavedPlot } from "./stageStorage";

type PlotsDialogProps = {
  plots: SavedPlot[];
  currentId: string;
  canSave: boolean;
  /** Returns whether the plot was opened. */
  onOpen: (id: string) => boolean;
  onCreate: (plot: StagePlot) => boolean;
  onRename: (id: string, name: string) => void;
  onRenameEnd: () => void;
  onCopy: (id: string) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
};

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });

function count(amount: number, name: string) {
  // A no-break space keeps the number and the word on one line.
  return `${amount}\u00a0${name}${amount === 1 ? "" : "s"}`;
}

function describePlot({ stage, items, channels }: StagePlot) {
  const size = `${stage.width / 100} × ${stage.height / 100} m`;
  return [size, count(items.length, "item"), count(channels.length, "channel")].join(" · ");
}

export default function PlotsDialog({
  plots,
  currentId,
  canSave,
  onOpen,
  onCreate,
  onRename,
  onRenameEnd,
  onCopy,
  onDelete,
  onClose,
}: PlotsDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const isPressedOutside = useRef(false);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    // Otherwise a phone would open its keyboard for the first name.
    heading.current?.focus();
    return () => element?.close();
  }, []);

  function closeIf(isDone: boolean) {
    if (isDone) dialog.current?.close();
  }

  return (
    <dialog
      ref={dialog}
      className="plots-dialog"
      aria-labelledby="plots-heading"
      onClose={() => {
        // In development, React closes and reopens it once.
        if (!dialog.current?.open) onClose();
      }}
      // Selecting text in a name can end outside the window, which shouldn't close it.
      onPointerDown={(event) => {
        isPressedOutside.current = event.target === event.currentTarget;
      }}
      onClick={(event) => closeIf(isPressedOutside.current && event.target === event.currentTarget)}
    >
      <div className="plots-content">
        <header>
          <h2 id="plots-heading" ref={heading} tabIndex={-1}>
            My plots
          </h2>
          <button
            type="button"
            className="icon-button"
            aria-label="Close"
            title="Close"
            onClick={() => closeIf(true)}
          >
            <Icon name="close" />
          </button>
        </header>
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
              onClick={() => closeIf(onCreate(emptyPlot))}
            >
              <Icon name="add" />
              Empty stage
            </button>
            <button type="button" onClick={() => closeIf(onCreate(samplePlot))}>
              <Icon name="add" />
              Sample band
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
                  onClick={() => closeIf(onOpen(id))}
                >
                  <PlotPreview plot={plot} />
                </button>
                <input
                  aria-label={`Name of ${name}`}
                  placeholder="Untitled plot"
                  value={plot.name}
                  maxLength={plotNameMaxLength}
                  onChange={(event) => onRename(id, event.currentTarget.value)}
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
                    onClick={() => {
                      if (!window.confirm(`Delete "${name}"? This can't be undone.`)) return;
                      onDelete(id);
                      // The button disappears, so keep the keyboard in the window.
                      heading.current?.focus();
                    }}
                  >
                    <Icon name="trash" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </dialog>
  );
}
