import CharacterMenu from "./CharacterMenu";
import { equipment, type StageItem } from "./equipment";
import type { CharacterId } from "./equipment-art/characters";
import { finishOnEnter } from "./finishOnEnter";
import Icon from "./Icon";
import type { ItemSize } from "./itemSize";
import ItemSizeFields from "./ItemSizeFields";
import { rotationStep } from "./stageEditing";
import { labelMaxLength } from "./stageLabel";

type SelectionBarProps = {
  item: StageItem;
  overlaps: { above: boolean; below: boolean };
  onRename: (id: string, label: string) => void;
  onRenameEnd: () => void;
  onChangeCharacter: (id: string, character: CharacterId) => void;
  onResize: (id: string, size: ItemSize) => void;
  onRotate: (id: string, degrees: number) => void;
  onDuplicate: (id: string) => void;
  onReorder: (id: string, place: "front" | "back") => void;
  onToggleLabel: (id: string) => void;
  onDelete: (id: string) => void;
  /** On phones, where the other controls return after editing. */
  onDone?: () => void;
};

export default function SelectionBar({
  item,
  overlaps,
  onRename,
  onRenameEnd,
  onChangeCharacter,
  onResize,
  onRotate,
  onDuplicate,
  onReorder,
  onToggleLabel,
  onDelete,
  onDone,
}: SelectionBarProps) {
  const { id, label, labelHidden } = item;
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
          enterKeyHint="done"
          onKeyDown={finishOnEnter}
          onBlur={onRenameEnd}
        />
      </label>
      {equipment[item.kind].character && (
        <CharacterMenu key={id} item={item} onChange={onChangeCharacter} />
      )}
      {item.kind === "custom" && <ItemSizeFields key={id} item={item} onResize={onResize} />}
      {onDone && (
        <button type="button" className="primary-button done-button" onClick={onDone}>
          Done
        </button>
      )}
      {/* aria-disabled keeps the keyboard focus here after the button has done its work. */}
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
