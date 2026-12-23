import { useEffect, useRef, useState } from "react";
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
import { loadStageItems, saveStageItems } from "./stageStorage";
import { useEquipmentDrag } from "./useEquipmentDrag";
import "./App.css";

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [stageItems, setStageItems] = useState<StageItem[]>(loadStageItems);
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

  const isDragging = dragPreview !== null;

  useEffect(() => saveStageItems(stageItems), [stageItems]);

  useEffect(() => {
    if (selectedId === null || isDragging) return;

    function deleteSelected(event: KeyboardEvent) {
      if (event.key !== "Delete" && event.key !== "Backspace") return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target instanceof HTMLInputElement) return;

      event.preventDefault();
      setStageItems((items) => items.filter((item) => item.id !== selectedId));
      setSelectedId(null);
    }

    window.addEventListener("keydown", deleteSelected);
    return () => window.removeEventListener("keydown", deleteSelected);
  }, [selectedId, isDragging]);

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

  function resetStage() {
    if (!window.confirm("Replace your stage with the sample setup? This can't be undone.")) {
      return;
    }

    setStageItems(initialStageItems);
    setSelectedId(null);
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
        <div className="stage-controls">
          {selectedItem && (
            <>
              <label className="equipment-label">
                Equipment label
                <input
                  value={selectedItem.label}
                  onChange={(event) =>
                    updateEquipment(selectedItem.id, { label: event.currentTarget.value })
                  }
                />
              </label>
              <button type="button" onClick={() => removeEquipment(selectedItem.id)}>
                Delete
              </button>
            </>
          )}
          <button type="button" className="reset-button" onClick={resetStage}>
            Reset
          </button>
        </div>
      </div>
      {dragPreview && <DragPreview {...dragPreview} />}
    </main>
  );
}
