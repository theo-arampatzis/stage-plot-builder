import type { StageItem } from "./equipment";
import Icon from "./Icon";
import { rotationStep } from "./stageEditing";
import { labelMaxLength } from "./stageLabel";

type SelectionBarProps = {
  item: StageItem | undefined;
  onRename: (id: string, label: string) => void;
  onRenameEnd: () => void;
  onRotate: (id: string, degrees: number) => void;
  onDuplicate: (id: string) => void;
  onReorder: (id: string, place: "front" | "back") => void;
  onToggleLabel: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function SelectionBar({
  item,
  onRename,
  onRenameEnd,
  onRotate,
  onDuplicate,
  onReorder,
  onToggleLabel,
  onDelete,
}: SelectionBarProps) {
  if (!item) {
    return (
      <div className="selection-bar">
        <p>Select an item on the stage to edit it.</p>
      </div>
    );
  }

  const { id, label, labelHidden } = item;
  const actions = [
    { name: "Rotate left", hint: " (Shift+R)", icon: "rotateLeft", run: () => onRotate(id, -rotationStep) },
    { name: "Rotate right", hint: " (R)", icon: "rotateRight", run: () => onRotate(id, rotationStep) },
    { name: "Duplicate", hint: " (Ctrl+D or ⌘D)", icon: "duplicate", run: () => onDuplicate(id) },
    { name: "Bring to front", hint: "", icon: "toFront", run: () => onReorder(id, "front") },
    { name: "Send to back", hint: "", icon: "toBack", run: () => onReorder(id, "back") },
    {
      name: labelHidden ? "Show label" : "Hide label",
      hint: "",
      icon: labelHidden ? "labelOff" : "label",
      run: () => onToggleLabel(id),
    },
  ] as const;

  return (
    <div className="selection-bar">
      <label>
        Equipment label
        <input
          value={label}
          maxLength={labelMaxLength}
          onChange={(event) => onRename(id, event.currentTarget.value)}
          onBlur={onRenameEnd}
        />
      </label>
      <div className="selection-actions">
        {actions.map(({ name, hint, icon, run }) => (
          <button
            key={icon.startsWith("label") ? "label" : icon}
            type="button"
            className="icon-button"
            aria-label={name}
            title={name + hint}
            onClick={run}
          >
            <Icon name={icon} />
          </button>
        ))}
        <button type="button" onClick={() => onDelete(id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
