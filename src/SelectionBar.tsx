import type { StageItem } from "./equipment";
import Icon from "./Icon";
import { rotationStep, scaleLimits, scaleStep } from "./stageEditing";
import { labelMaxLength } from "./stageLabel";

type SelectionBarProps = {
  item: StageItem;
  overlaps: { above: boolean; below: boolean };
  onRename: (id: string, label: string) => void;
  onRenameEnd: () => void;
  onResize: (id: string, change: number) => void;
  onResetSize: (id: string) => void;
  onRotate: (id: string, degrees: number) => void;
  onDuplicate: (id: string) => void;
  onReorder: (id: string, place: "front" | "back") => void;
  onToggleLabel: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function SelectionBar({
  item,
  overlaps,
  onRename,
  onRenameEnd,
  onResize,
  onResetSize,
  onRotate,
  onDuplicate,
  onReorder,
  onToggleLabel,
  onDelete,
}: SelectionBarProps) {
  const { id, label, labelHidden, scale = 1 } = item;
  const actions = [
    {
      key: "rotate-left",
      name: "Rotate left",
      title: "Rotate left (Shift+R)",
      icon: "rotateLeft",
      run: () => onRotate(id, -rotationStep),
    },
    {
      key: "rotate-right",
      name: "Rotate right",
      title: "Rotate right (R)",
      icon: "rotateRight",
      run: () => onRotate(id, rotationStep),
    },
    {
      key: "duplicate",
      name: "Duplicate",
      title: "Duplicate (Ctrl+D or ⌘D)",
      icon: "duplicate",
      run: () => onDuplicate(id),
    },
    {
      key: "front",
      name: "Bring to front",
      title: overlaps.above ? "Bring to front" : "Bring to front (nothing covers this item)",
      icon: "toFront",
      isOff: !overlaps.above,
      run: () => onReorder(id, "front"),
    },
    {
      key: "back",
      name: "Send to back",
      title: overlaps.below ? "Send to back" : "Send to back (this item covers nothing)",
      icon: "toBack",
      isOff: !overlaps.below,
      run: () => onReorder(id, "back"),
    },
    {
      key: "label",
      name: labelHidden ? "Show label" : "Hide label",
      title: labelHidden ? "Show label" : "Hide label",
      icon: labelHidden ? "labelOff" : "label",
      run: () => onToggleLabel(id),
    },
  ] as const;

  return (
    <div className="selection-bar">
      <label>
        <span className="wide-bar-only">Equipment label</span>
        <input
          value={label}
          maxLength={labelMaxLength}
          onChange={(event) => onRename(id, event.currentTarget.value)}
          onBlur={onRenameEnd}
        />
      </label>
      {/* aria-disabled keeps the keyboard focus here after the button has done its work. */}
      <div className="size-controls">
        <button
          type="button"
          className="icon-button"
          aria-label="Make smaller"
          title="Make smaller (−)"
          aria-disabled={scale === scaleLimits.min}
          onClick={() => onResize(id, -scaleStep)}
        >
          <Icon name="minus" />
        </button>
        <button
          type="button"
          className="size-button"
          aria-label={`${Math.round(scale * 100)}%, ${scale === 1 ? "real size" : "back to real size"}`}
          title={scale === 1 ? "Real size" : "Back to real size"}
          aria-disabled={scale === 1}
          onClick={() => onResetSize(id)}
        >
          {Math.round(scale * 100)}%
        </button>
        <button
          type="button"
          className="icon-button"
          aria-label="Make larger"
          title="Make larger (+)"
          aria-disabled={scale === scaleLimits.max}
          onClick={() => onResize(id, scaleStep)}
        >
          <Icon name="add" />
        </button>
      </div>
      <div className="selection-actions">
        {actions.map(({ key, name, title, icon, run, ...action }) => {
          const isOff = "isOff" in action && action.isOff;
          return (
            <button
              key={key}
              type="button"
              className="icon-button"
              aria-label={name}
              title={title}
              aria-disabled={isOff}
              onClick={isOff ? undefined : run}
            >
              <Icon name={icon} />
            </button>
          );
        })}
        <button type="button" onClick={() => onDelete(id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
