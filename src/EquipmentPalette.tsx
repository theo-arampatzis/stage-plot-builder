import { useState } from "react";
import {
  equipment,
  equipmentCategories,
  equipmentKinds,
  findEquipment,
  type EquipmentCategory,
  type EquipmentKind,
} from "./equipment";
import Thumbnail from "./Thumbnail";
import type { EquipmentDrag } from "./useEquipmentDrag";

type EquipmentPaletteProps = Pick<
  EquipmentDrag,
  "startEquipmentPointer" | "isEquipmentClick" | "equipmentPointerHandlers"
> & {
  hidden: boolean;
  onAdd: (kind: EquipmentKind) => void;
};

// Categories appear once they have equipment.
const visibleCategories = equipmentCategories.filter(({ id }) =>
  equipmentKinds.some((kind) => equipment[kind].category === id),
);

export default function EquipmentPalette({
  startEquipmentPointer,
  isEquipmentClick,
  equipmentPointerHandlers,
  hidden,
  onAdd,
}: EquipmentPaletteProps) {
  const [category, setCategory] = useState<EquipmentCategory | null>(null);
  const [search, setSearch] = useState("");
  const kinds = findEquipment(search, category);

  return (
    <section
      id="equipment-panel"
      className="equipment-palette"
      aria-label="Equipment"
      hidden={hidden}
    >
      <div className="category-list" role="group" aria-label="Categories">
        {[{ id: null, name: "All" }, ...visibleCategories].map(({ id, name }) => (
          <button
            key={name}
            type="button"
            data-category={id ?? "all"}
            aria-pressed={category === id}
            onClick={() => {
              setCategory(id);
              setSearch("");
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="equipment-browser">
        <input
          type="search"
          className="equipment-search"
          aria-label="Search equipment"
          placeholder="Search equipment"
          value={search}
          onChange={(event) => {
            // Searching always looks through every category.
            setCategory(null);
            setSearch(event.currentTarget.value);
          }}
        />
        <div className="equipment-buttons">
          {kinds.map((kind) => (
            <button
              key={kind}
              type="button"
              data-category={equipment[kind].category}
              onClick={(event) => {
                if (isEquipmentClick(event)) onAdd(kind);
              }}
              onPointerDown={(event) => startEquipmentPointer(event, { kind, character: equipment[kind].character })}
              {...equipmentPointerHandlers}
            >
              <Thumbnail kind={kind} character={equipment[kind].character} />
              <span className="equipment-name">{equipment[kind].name}</span>
            </button>
          ))}
        </div>
        <p className="no-results" role="status">
          {kinds.length === 0 && "No matching equipment."}
        </p>
      </div>
    </section>
  );
}
