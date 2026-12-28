import Icon from "./Icon";

type GroupBarProps = {
  count: number;
  onDuplicate: () => void;
  onDelete: () => void;
  onDone: () => void;
};

/** Controls for several selected items. */
export default function GroupBar({ count, onDuplicate, onDelete, onDone }: GroupBarProps) {
  const isOff = count === 0;

  return (
    <div className="selection-bar group-bar">
      <p>
        {isOff ? (
          "Select the items that you want to move together."
        ) : (
          <>
            <strong>{count} selected</strong>
            <span className="group-hint"> Drag one to move them all.</span>
          </>
        )}
      </p>
      <div className="selection-actions">
        <button
          type="button"
          title="Duplicate (Ctrl+D or ⌘D)"
          aria-disabled={isOff}
          onClick={isOff ? undefined : onDuplicate}
        >
          <Icon name="duplicate" />
          Duplicate
        </button>
        <button type="button" aria-disabled={isOff} onClick={isOff ? undefined : onDelete}>
          Delete
        </button>
        <button type="button" className="primary-button" onClick={onDone}>
          Done
        </button>
      </div>
    </div>
  );
}
