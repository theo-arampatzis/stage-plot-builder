import { useRef, useState } from "react";
import DragPreview from "./DragPreview";
import EquipmentPalette from "./EquipmentPalette";
import StageCanvas from "./StageCanvas";
import {
  equipmentDefaults,
  initialStageItems,
  type EquipmentKind,
  type StageItem,
} from "./equipment";
import type { StagePosition } from "./stageGeometry";
import { useEquipmentDrag } from "./useEquipmentDrag";
import "./App.css";

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [stageItems, setStageItems] = useState<StageItem[]>(initialStageItems);
  const stage = useRef<SVGSVGElement>(null);
  const { dragPreview, ...dragHandlers } = useEquipmentDrag({
    stage,
    onAdd: addEquipment,
    onMove: moveEquipment,
    onRemove: removeEquipment,
  });
  const selectedItem = stageItems.find((item) => item.id === selectedId);
  const draggedEquipment = dragPreview?.equipment;
  const draggedId = draggedEquipment && "id" in draggedEquipment ? draggedEquipment.id : null;

  function addEquipment(kind: EquipmentKind, position?: StagePosition) {
    const defaults = equipmentDefaults[kind];
    const { x, y } = position ?? defaults;
    const item: StageItem = {
      id: crypto.randomUUID(),
      kind,
      x,
      y,
      label: `New ${defaults.name.toLowerCase()}`,
    };

    setStageItems((items) => [...items, item]);
    setSelectedId(item.id);
  }

  function updateEquipment(id: string, changes: Partial<Omit<StageItem, "id">>) {
    setStageItems((items) =>
      items.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    );
  }

  function moveEquipment(id: string, position: StagePosition) {
    updateEquipment(id, position);
    setSelectedId(id);
  }

  function removeEquipment(id: string) {
    setStageItems((items) => items.filter((item) => item.id !== id));
    setSelectedId((selected) => (selected === id ? null : selected));
  }

  return (
    <main className="stage-layout">
      <EquipmentPalette {...dragHandlers} onAdd={addEquipment} />
      <div>
        <StageCanvas
          {...dragHandlers}
          stage={stage}
          items={stageItems}
          selectedId={selectedId}
          draggedId={draggedId}
          onSelect={setSelectedId}
        />
        {selectedItem && (
          <label className="equipment-label">
            Equipment label
            <input
              value={selectedItem.label}
              onChange={(event) =>
                updateEquipment(selectedItem.id, { label: event.currentTarget.value })
              }
            />
          </label>
        )}
      </div>
      {dragPreview && <DragPreview {...dragPreview} />}
    </main>
  );
}
