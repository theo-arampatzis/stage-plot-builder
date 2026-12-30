import { useState } from "react";
import {
  equipment,
  equipmentCategories,
  equipmentKinds,
  findEquipment,
  type EquipmentCategory,
} from "./equipment";
import EquipmentCards, { type EquipmentCardsProps } from "./EquipmentCards";

type EquipmentPaletteProps = EquipmentCardsProps & { hidden: boolean };

// Categories appear once they have equipment. People have their own panel.
const visibleCategories = equipmentCategories.filter(
  ({ id }) => id !== "people" && equipmentKinds.some((kind) => equipment[kind].category === id),
);

export default function EquipmentPalette({ hidden, ...cards }: EquipmentPaletteProps) {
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
            // Searching always looks through every category, and the people.
            setCategory(null);
            setSearch(event.currentTarget.value);
          }}
        />
        <EquipmentCards {...cards} kinds={kinds}>
          <h2 className="found-people">People</h2>
        </EquipmentCards>
        <p className="no-results" role="status">
          {kinds.length === 0 && "No matching equipment."}
        </p>
      </div>
    </section>
  );
}
