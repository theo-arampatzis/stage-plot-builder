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
import { findOpenPosition, type StagePosition } from "./stageGeometry";
import { createStageHistory, stageHistoryReducer } from "./stageHistory";
import { loadStageItems, saveStageItems } from "./stageStorage";
import { useEquipmentDrag } from "./useEquipmentDrag";
import "./App.css";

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
      dispatch({
        type: "change",
        update: (items) => items.filter((item) => item.id !== selectedId),
      });
      setSelectedId(null);
    }

    window.addEventListener("keydown", deleteSelected);
    return () => window.removeEventListener("keydown", deleteSelected);
  }, [selectedId, isDragging]);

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
    const { x, y } = position ?? findOpenPosition(kind, stageItems);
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

  function moveEquipment(id: string, { x, y }: StagePosition) {
    dispatch({
      type: "change",
      update: (items) =>
        items.map((item) =>
          item.id === id && (item.x !== x || item.y !== y) ? { ...item, x, y } : item,
        ),
    });
    setSelectedId(id);
  }

  function removeEquipment(id: string) {
    dispatch({ type: "change", update: (items) => items.filter((item) => item.id !== id) });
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
