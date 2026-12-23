import {
  equipmentDefaults,
  equipmentKinds,
  stageSymbols,
  type EquipmentKind,
} from "./equipment";
import type { EquipmentDrag } from "./useEquipmentDrag";

type EquipmentPaletteProps = Pick<
  EquipmentDrag,
  "startEquipmentPointer" | "isEquipmentClick" | "equipmentPointerHandlers"
> & {
  onAdd: (kind: EquipmentKind) => void;
};

export default function EquipmentPalette({
  startEquipmentPointer,
  isEquipmentClick,
  equipmentPointerHandlers,
  onAdd,
}: EquipmentPaletteProps) {
  return (
    <aside className="equipment-palette" aria-labelledby="equipment-heading">
      <h2 id="equipment-heading">Equipment</h2>
      <div className="equipment-buttons">
        {equipmentKinds.map((kind) => {
          const Symbol = stageSymbols[kind];

          return (
            <button
              key={kind}
              type="button"
              style={{ touchAction: "none", userSelect: "none" }}
              onClick={(event) => {
                if (isEquipmentClick(event)) onAdd(kind);
              }}
              onPointerDown={(event) => startEquipmentPointer(event, { kind })}
              {...equipmentPointerHandlers}
            >
              <svg viewBox="-36 -24 72 48" aria-hidden="true">
                <Symbol x={0} y={0} />
              </svg>
              {equipmentDefaults[kind].name}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
