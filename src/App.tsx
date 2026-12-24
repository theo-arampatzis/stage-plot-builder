import { useEffect, useReducer, useRef, useState } from "react";
import DragPreview from "./DragPreview";
import EquipmentPalette from "./EquipmentPalette";
import SelectionBar from "./SelectionBar";
import StageCanvas from "./StageCanvas";
import TopBar from "./TopBar";
import {
  equipment,
  initialStageItems,
  type EquipmentKind,
  type StageItem,
} from "./equipment";
import { downloadStagePng } from "./exportStage";
import {
  duplicateItem,
  moveItem,
  nudgeItem,
  removeItem,
  reorderItem,
  rotateItem,
  rotationStep,
  toggleItemLabel,
} from "./stageEditing";
import { findOpenPosition, type StagePosition } from "./stageGeometry";
import { createStageHistory, stageHistoryReducer } from "./stageHistory";
import { loadStageItems, saveStageItems } from "./stageStorage";
import { useEquipmentDrag } from "./useEquipmentDrag";
import "./App.css";

// Centimetres per arrow key press, and with Shift.
const nudge = 5;
const largeNudge = 50;
const arrowDirections: Record<string, StagePosition> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

function getShortcutKey(event: KeyboardEvent) {
  // Non-Latin layouts report their own letters, so fall back to the physical key.
  const key = /^[a-z]$/i.test(event.key) ? event.key : event.code.replace("Key", "");
  return key.toLowerCase();
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [history, dispatch] = useReducer(stageHistoryReducer, null, () =>
    createStageHistory(loadStageItems()),
  );
  const stageItems = history.present;
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const [exportFailed, setExportFailed] = useState(false);
  const stage = useRef<SVGSVGElement>(null);
  const { dragPreview, ...dragHandlers } = useEquipmentDrag({
    stage,
    onAdd: addEquipment,
    onMove: moveEquipment,
    onRemove: removeEquipment,
  });
  const selectedItem = stageItems.find((item) => item.id === selectedId);
  const activeId = selectedItem?.id ?? null;
  const draggedEquipment = dragPreview?.equipment;
  const draggedId = draggedEquipment && "id" in draggedEquipment ? draggedEquipment.id : null;
  const isDragging = dragPreview !== null;

  useEffect(() => saveStageItems(stageItems), [stageItems]);

  useEffect(() => {
    if (activeId === null || isDragging) return;
    const id = activeId;

    function handleEditingShortcut(event: KeyboardEvent) {
      if (event.target instanceof HTMLInputElement || event.altKey) return;

      if (event.ctrlKey || event.metaKey) {
        if (getShortcutKey(event) !== "d" || event.shiftKey) return;
        // The browser would bookmark the page.
        event.preventDefault();
        if (!event.repeat) duplicateEquipment(id);
        return;
      }

      const direction = Object.hasOwn(arrowDirections, event.key)
        ? arrowDirections[event.key]
        : null;
      if (event.key === "Delete" || event.key === "Backspace") {
        removeEquipment(id);
      } else if (direction) {
        const step = event.shiftKey ? largeNudge : nudge;
        dispatch({
          type: "change",
          group: `nudge:${id}`,
          update: (items) => nudgeItem(items, id, direction.x * step, direction.y * step),
        });
      } else if (getShortcutKey(event) === "r") {
        dispatch({
          type: "change",
          group: `rotate:${id}`,
          update: (items) => rotateItem(items, id, event.shiftKey ? -rotationStep : rotationStep),
        });
      } else {
        return;
      }
      event.preventDefault();
    }

    // Holding a key down is one undo step.
    function endHeldKey(event: KeyboardEvent) {
      if (!(event.target instanceof HTMLInputElement)) dispatch({ type: "endGroup" });
    }

    window.addEventListener("keydown", handleEditingShortcut);
    window.addEventListener("keyup", endHeldKey);
    return () => {
      window.removeEventListener("keydown", handleEditingShortcut);
      window.removeEventListener("keyup", endHeldKey);
    };
  }, [activeId, isDragging]);

  useEffect(() => {
    function handleHistoryShortcut(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return;

      const key = getShortcutKey(event);
      const isRedo = (key === "z" && event.shiftKey) || (key === "y" && event.ctrlKey);
      if (key !== "z" && !isRedo) return;

      // The search field keeps its own undo.
      if (event.target instanceof HTMLInputElement && event.target.type === "search") return;

      // Also replaces the label field's own undo, so a rename is one step.
      event.preventDefault();
      if (!isDragging) dispatch({ type: isRedo ? "redo" : "undo" });
    }

    window.addEventListener("keydown", handleHistoryShortcut);
    return () => window.removeEventListener("keydown", handleHistoryShortcut);
  }, [isDragging]);

  function addEquipment(kind: EquipmentKind, position?: StagePosition) {
    const { x, y } = position ?? findOpenPosition({ kind }, stageItems);
    const item: StageItem = {
      id: crypto.randomUUID(),
      kind,
      x,
      y,
      label: equipment[kind].name,
    };

    dispatch({ type: "change", update: (items) => [...items, item] });
    setSelectedId(item.id);
  }

  function renameEquipment(id: string, label: string) {
    dispatch({
      type: "change",
      group: `rename:${id}`,
      update: (items) => items.map((item) => (item.id === id ? { ...item, label } : item)),
    });
  }

  function moveEquipment(id: string, position: StagePosition) {
    dispatch({ type: "change", update: (items) => moveItem(items, id, position) });
    setSelectedId(id);
  }

  function rotateEquipment(id: string, degrees: number) {
    dispatch({ type: "change", update: (items) => rotateItem(items, id, degrees) });
  }

  function duplicateEquipment(id: string) {
    const newId = crypto.randomUUID();
    dispatch({ type: "change", update: (items) => duplicateItem(items, id, newId) });
    setSelectedId(newId);
  }

  function reorderEquipment(id: string, place: "front" | "back") {
    dispatch({ type: "change", update: (items) => reorderItem(items, id, place) });
  }

  function toggleEquipmentLabel(id: string) {
    dispatch({ type: "change", update: (items) => toggleItemLabel(items, id) });
  }

  function removeEquipment(id: string) {
    dispatch({ type: "change", update: (items) => removeItem(items, id) });
    setSelectedId((selected) => (selected === id ? null : selected));
  }

  function resetStage() {
    if (!window.confirm("Replace your stage with the sample setup?")) return;

    dispatch({ type: "change", update: () => initialStageItems });
    setSelectedId(null);
  }

  async function exportPng() {
    if (!stage.current) return;

    setExportFailed(false);
    try {
      await downloadStagePng(stage.current);
    } catch {
      setExportFailed(true);
    }
  }

  return (
    <div className="app">
      <TopBar
        isPanelOpen={isPanelOpen}
        canUndo={history.past.length > 0}
        canRedo={history.future.length > 0}
        onTogglePanel={() => setIsPanelOpen((open) => !open)}
        onUndo={() => dispatch({ type: "undo" })}
        onRedo={() => dispatch({ type: "redo" })}
        onReset={resetStage}
        onExport={exportPng}
      />
      <div className="workspace">
        <EquipmentPalette {...dragHandlers} hidden={!isPanelOpen} onAdd={addEquipment} />
        <main className="stage-area">
          <SelectionBar
            item={selectedItem}
            onRename={renameEquipment}
            onRenameEnd={() => dispatch({ type: "endGroup" })}
            onRotate={rotateEquipment}
            onDuplicate={duplicateEquipment}
            onReorder={reorderEquipment}
            onToggleLabel={toggleEquipmentLabel}
            onDelete={removeEquipment}
          />
          {exportFailed && (
            <p className="error-message" role="alert">
              The image couldn't be created. Please try again.
            </p>
          )}
          <div className="stage-frame">
            <StageCanvas
              {...dragHandlers}
              stage={stage}
              items={stageItems}
              selectedId={selectedId}
              draggedId={draggedId}
              onSelect={setSelectedId}
            />
          </div>
        </main>
      </div>
      {dragPreview && <DragPreview {...dragPreview} />}
    </div>
  );
}
