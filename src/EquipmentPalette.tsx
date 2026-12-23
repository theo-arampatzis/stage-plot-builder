import { useState } from "react";
import {
  equipment,
  equipmentCategories,
  equipmentKinds,
  findEquipment,
  type EquipmentCategory,
  type EquipmentKind,
} from "./equipment";
import type { EquipmentDrag } from "./useEquipmentDrag";

type EquipmentPaletteProps = Pick<
  EquipmentDrag,
  "startEquipmentPointer" | "isEquipmentClick" | "equipmentPointerHandlers"
> & {
  hidden: boolean;
  onAdd: (kind: EquipmentKind) => void;
};

const thumbnailPadding = 4;

// Categories appear once they have equipment.
const visibleCategories = equipmentCategories.filter(({ id }) =>
  equipmentKinds.some((kind) => equipment[kind].category === id),
);

function Thumbnail({ kind }: { kind: EquipmentKind }) {
  const { Art, box } = equipment[kind];
  const viewBox = [
    box.left - thumbnailPadding,
    box.top - thumbnailPadding,
    box.right - box.left + thumbnailPadding * 2,
    box.bottom - box.top + thumbnailPadding * 2,
  ].join(" ");

  return (
    <svg viewBox={viewBox} aria-hidden="true">
      <Art />
    </svg>
  );
}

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
    <aside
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
              onClick={(event) => {
                if (isEquipmentClick(event)) onAdd(kind);
              }}
              onPointerDown={(event) => startEquipmentPointer(event, { kind })}
              {...equipmentPointerHandlers}
            >
              <Thumbnail kind={kind} />
              {equipment[kind].name}
            </button>
          ))}
        </div>
        <p className="no-results" role="status">
          {kinds.length === 0 && "No matching equipment."}
        </p>
      </div>
    </aside>
  );
}
