import Icon from "./Icon";
import { rotationStep } from "./stageEditing";

type GroupBarProps = {
  count: number;
  /** Whether the stage has room for the group after turning it. */
  canRotate: { left: boolean; right: boolean };
  onRotate: (degrees: number) => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onDone: () => void;
};

/** Controls for several selected items. */
export default function GroupBar({ count, canRotate, onRotate, onDuplicate, onDelete, onDone }: GroupBarProps) {
  const isOff = count === 0;
  const turns = [
    { name: "Rotate left", key: "Shift+R", icon: "rotateLeft", degrees: -rotationStep, isFree: canRotate.left },
    { name: "Rotate right", key: "R", icon: "rotateRight", degrees: rotationStep, isFree: canRotate.right },
  ] as const;

  return (
    <div className="selection-bar group-bar">
      <p>
        {isOff ? (
          "Select the items that you want to move together."
        ) : (
          <>
            <strong>{count} selected</strong>
            <span className="group-hint"> Drag the frame to move them.</span>
          </>
        )}
      </p>
      <div className="selection-actions">
        {turns.map(({ name, key, icon, degrees, isFree }) => (
          <button
            key={name}
            type="button"
            className="icon-button"
            aria-label={name}
            title={isOff || isFree ? `${name} (${key})` : `${name} (no room on the stage)`}
            aria-disabled={isOff || !isFree}
            onClick={isOff || !isFree ? undefined : () => onRotate(degrees)}
          >
            <Icon name={icon} />
          </button>
        ))}
        <button
          type="button"
          className="icon-button"
          aria-label="Duplicate"
          title="Duplicate (Ctrl+D or ⌘D)"
          aria-disabled={isOff}
          onClick={isOff ? undefined : onDuplicate}
        >
          <Icon name="duplicate" />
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
