import type { StageItem } from "./equipment";
import { labelMaxLength } from "./stageLabel";

type SelectionBarProps = {
  item: StageItem | undefined;
  onRename: (id: string, label: string) => void;
  onRenameEnd: () => void;
  onDelete: (id: string) => void;
};

export default function SelectionBar({
  item,
  onRename,
  onRenameEnd,
  onDelete,
}: SelectionBarProps) {
  return (
    <div className="selection-bar">
      {item ? (
        <>
          <label>
            Equipment label
            <input
              value={item.label}
              maxLength={labelMaxLength}
              onChange={(event) => onRename(item.id, event.currentTarget.value)}
              onBlur={onRenameEnd}
            />
          </label>
          <button type="button" onClick={() => onDelete(item.id)}>
            Delete
          </button>
        </>
      ) : (
        <p>Select an item on the stage to rename or delete it.</p>
      )}
    </div>
  );
}
