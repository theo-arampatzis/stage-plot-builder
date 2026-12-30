import type { ReactNode } from "react";
import { equipment, isPerson, type EquipmentKind } from "./equipment";
import type { CharacterId } from "./equipment-art/characters";
import Thumbnail from "./Thumbnail";
import type { EquipmentDrag } from "./useEquipmentDrag";

export type EquipmentCardsProps = Pick<
  EquipmentDrag,
  "startEquipmentPointer" | "isEquipmentClick" | "equipmentPointerHandlers"
> & {
  /** Who the people are. */
  character: CharacterId;
  onAdd: (kind: EquipmentKind) => void;
};

/** What can be put on the stage, with a click or by dragging it there. */
export default function EquipmentCards({
  kinds,
  character,
  onAdd,
  startEquipmentPointer,
  isEquipmentClick,
  equipmentPointerHandlers,
  children,
}: EquipmentCardsProps & { kinds: EquipmentKind[]; children?: ReactNode }) {
  const people = kinds.filter(isPerson);
  const renderCard = (kind: EquipmentKind) => {
    const who = isPerson(kind) ? character : undefined;
    return (
      <button
        key={kind}
        type="button"
        data-category={equipment[kind].category}
        onClick={(event) => {
          if (isEquipmentClick(event)) onAdd(kind);
        }}
        onPointerDown={(event) => startEquipmentPointer(event, { kind, character: who })}
        {...equipmentPointerHandlers}
      >
        <Thumbnail kind={kind} character={who} />
        <span className="equipment-name">{equipment[kind].name}</span>
      </button>
    );
  };

  return (
    <div className="equipment-buttons">
      {kinds.filter((kind) => !isPerson(kind)).map(renderCard)}
      {people.length > 0 && children}
      {people.map(renderCard)}
    </div>
  );
}
