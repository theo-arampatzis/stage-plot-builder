import { useEffect, useReducer, useRef, useState } from "react";
import DragPreview from "./DragPreview";
import EquipmentPalette from "./EquipmentPalette";
import Icon from "./Icon";
import SelectionBar from "./SelectionBar";
import StageCanvas from "./StageCanvas";
import StageSizeControls from "./StageSizeControls";
import TopBar from "./TopBar";
import ZoomControls from "./ZoomControls";
import { equipment, type EquipmentKind, type StageItem } from "./equipment";
import { downloadStagePng } from "./exportStage";
import {
  duplicateItem,
  getOverlaps,
  moveItem,
  nudgeItem,
  removeItem,
  reorderItem,
  resetItemSize,
  resizeItem,
  resizeStage,
  rotateItem,
  rotationStep,
  scaleStep,
  toggleItemLabel,
  transformItem,
  type ItemTransform,
} from "./stageEditing";
import { findOpenPosition, type StagePosition } from "./stageGeometry";
import { createStageHistory, stageHistoryReducer } from "./stageHistory";
import { samplePlot, type StageSize } from "./stagePlot";
import { loadGridSetting, loadPlot, saveGridSetting, savePlot } from "./stageStorage";
import { useEquipmentDrag } from "./useEquipmentDrag";
import { useStageView } from "./useStageView";
import { useTransformHandles } from "./useTransformHandles";
import "./App.css";

// Screens where the open equipment panel would cover most of the stage.
const smallScreen = "(max-width: 720px), (max-height: 540px) and (min-aspect-ratio: 4/3)";

// Centimetres per arrow key press, and with Shift.
const nudge = 5;
const largeNudge = 50;
const arrowDirections: Record<string, StagePosition> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

/** Tells screen readers what an edit did. Leaves out the label, which is read while typing. */
function describeItem({ kind, x, y, rotation = 0, scale = 1 }: StageItem) {
  const metres = (centimetres: number) => `${Number((centimetres / 100).toFixed(2))} m`;
  return [
    `${equipment[kind].name}: ${metres(x)} from the left`,
    `${metres(y)} from the back`,
    ...(rotation === 0 ? [] : [`turned ${rotation}°`]),
    ...(scale === 1 ? [] : [`size ${Math.round(scale * 100)}%`]),
  ].join(", ");
}

function getShortcutKey(event: KeyboardEvent) {
  // Non-Latin layouts report their own letters, so fall back to the physical key.
  const key = /^[a-z]$/i.test(event.key) ? event.key : event.code.replace("Key", "");
  return key.toLowerCase();
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [history, dispatch] = useReducer(stageHistoryReducer, null, () =>
    createStageHistory(loadPlot()),
  );
  const plot = history.present;
  const [isPanelOpen, setIsPanelOpen] = useState(
    () => !window.matchMedia(smallScreen).matches,
  );
  const [isGridOn, setIsGridOn] = useState(loadGridSetting);
  const [exportFailed, setExportFailed] = useState(false);
  const stage = useRef<SVGSVGElement>(null);
  const { dragPreview, cancelEquipmentDrag, ...dragHandlers } = useEquipmentDrag({
    stage,
    stageSize: plot.stage,
    isSnapping: isGridOn,
    onSelect: setSelectedId,
    onAdd: addEquipment,
    onMove: moveEquipment,
    onRemove: removeEquipment,
  });
  const { getHandleProps, cancelHandleDrag } = useTransformHandles({
    stage,
    isSnapping: isGridOn,
    onTransform: transformEquipment,
    onTransformEnd: () => dispatch({ type: "endGroup" }),
  });
  const view = useStageView({
    svg: stage,
    stage: plot.stage,
    onPinchStart() {
      cancelEquipmentDrag();
      cancelHandleDrag();
    },
    onTapEmpty: () => setSelectedId(null),
  });
  const selectedItem = plot.items.find((item) => item.id === selectedId);
  const activeId = selectedItem?.id ?? null;
  const draggedEquipment = dragPreview?.equipment;
  const draggedId = draggedEquipment && "id" in draggedEquipment ? draggedEquipment.id : null;
  const isDragging = dragPreview !== null;

  useEffect(() => savePlot(plot), [plot]);
  useEffect(() => saveGridSetting(isGridOn), [isGridOn]);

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
    const { x, y } = position ?? findOpenPosition({ kind }, plot, view.visibleCenter);
    const item: StageItem = {
      id: crypto.randomUUID(),
      kind,
      x,
      y,
      label: equipment[kind].name,
    };

    dispatch({ type: "change", update: (plot) => ({ ...plot, items: [...plot.items, item] }) });
    setSelectedId(item.id);
  }

  function renamePlot(name: string) {
    dispatch({ type: "change", group: "rename-plot", update: (plot) => ({ ...plot, name }) });
  }

  function renameEquipment(id: string, label: string) {
    dispatch({
      type: "change",
      group: `rename:${id}`,
      update: (plot) => ({
        ...plot,
        items: plot.items.map((item) => (item.id === id ? { ...item, label } : item)),
      }),
    });
  }

  function moveEquipment(id: string, position: StagePosition) {
    dispatch({ type: "change", update: (plot) => moveItem(plot, id, position) });
    setSelectedId(id);
  }

  function rotateEquipment(id: string, degrees: number) {
    dispatch({ type: "change", update: (plot) => rotateItem(plot, id, degrees) });
  }

  function transformEquipment(id: string, transform: ItemTransform) {
    dispatch({
      type: "change",
      group: `transform:${id}`,
      update: (plot) => transformItem(plot, id, transform),
    });
  }

  function resizeEquipment(id: string, change: number) {
    dispatch({ type: "change", update: (plot) => resizeItem(plot, id, change) });
  }

  function resetEquipmentSize(id: string) {
    dispatch({ type: "change", update: (plot) => resetItemSize(plot, id) });
  }

  function changeStageSize(size: StageSize) {
    dispatch({ type: "change", update: (plot) => resizeStage(plot, size) });
  }

  function duplicateEquipment(id: string) {
    const newId = crypto.randomUUID();
    dispatch({ type: "change", update: (plot) => duplicateItem(plot, id, newId) });
    setSelectedId(newId);
  }

  function reorderEquipment(id: string, place: "front" | "back") {
    dispatch({ type: "change", update: (plot) => reorderItem(plot, id, place) });
  }

  function toggleEquipmentLabel(id: string) {
    dispatch({ type: "change", update: (plot) => toggleItemLabel(plot, id) });
  }

  function removeEquipment(id: string) {
    dispatch({ type: "change", update: (plot) => removeItem(plot, id) });
    // The focused item or button disappears, so keep the keyboard at the stage.
    stage.current?.focus({ preventScroll: true });
    setSelectedId((selected) => (selected === id ? null : selected));
  }

  function resetStage() {
    if (!window.confirm("Replace your stage with the sample setup?")) return;

    dispatch({ type: "change", update: () => samplePlot });
    setSelectedId(null);
  }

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
      if (event.key === "Escape") {
        setSelectedId(null);
      } else if (event.key === "Delete" || event.key === "Backspace") {
        removeEquipment(id);
      } else if (direction) {
        const step = event.shiftKey ? largeNudge : nudge;
        dispatch({
          type: "change",
          group: `nudge:${id}`,
          update: (plot) => nudgeItem(plot, id, direction.x * step, direction.y * step),
        });
      } else if (getShortcutKey(event) === "r") {
        dispatch({
          type: "change",
          group: `rotate:${id}`,
          update: (plot) => rotateItem(plot, id, event.shiftKey ? -rotationStep : rotationStep),
        });
      } else if (["+", "=", "-", "_"].includes(event.key)) {
        const change = event.key === "+" || event.key === "=" ? scaleStep : -scaleStep;
        dispatch({
          type: "change",
          group: `resize:${id}`,
          update: (plot) => resizeItem(plot, id, change),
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

  async function exportPng() {
    if (!stage.current) return;

    setExportFailed(false);
    try {
      await downloadStagePng(stage.current, plot);
    } catch {
      setExportFailed(true);
    }
  }

  return (
    <div className={isPanelOpen ? "app panel-open" : "app"}>
      <TopBar
        plotName={plot.name}
        isPanelOpen={isPanelOpen}
        isGridOn={isGridOn}
        canUndo={history.past.length > 0}
        canRedo={history.future.length > 0}
        onRenamePlot={renamePlot}
        onRenamePlotEnd={() => dispatch({ type: "endGroup" })}
        onTogglePanel={() => setIsPanelOpen((open) => !open)}
        onToggleGrid={() => setIsGridOn((on) => !on)}
        onUndo={() => dispatch({ type: "undo" })}
        onRedo={() => dispatch({ type: "redo" })}
        onReset={resetStage}
        onExport={exportPng}
      />
      <div className="workspace">
        <EquipmentPalette {...dragHandlers} hidden={!isPanelOpen} onAdd={addEquipment} />
        <main className="stage-area">
          {selectedItem ? (
            <SelectionBar
              item={selectedItem}
              overlaps={getOverlaps(plot, selectedItem)}
              onRename={renameEquipment}
              onRenameEnd={() => dispatch({ type: "endGroup" })}
              onResize={resizeEquipment}
              onResetSize={resetEquipmentSize}
              onRotate={rotateEquipment}
              onDuplicate={duplicateEquipment}
              onReorder={reorderEquipment}
              onToggleLabel={toggleEquipmentLabel}
              onDelete={removeEquipment}
            />
          ) : (
            <div className="selection-bar">
              <p>Select an item on the stage to edit it.</p>
              <StageSizeControls stage={plot.stage} onResize={changeStageSize} />
            </div>
          )}
          {exportFailed && (
            <p className="error-message" role="alert">
              The image couldn't be created. Please try again.
            </p>
          )}
          <div className="stage-frame">
            <StageCanvas
              {...dragHandlers}
              svg={stage}
              plot={plot}
              isGridOn={isGridOn}
              selectedId={selectedId}
              draggedId={draggedId}
              onSelect={setSelectedId}
              getHandleProps={getHandleProps}
              view={view}
            />
            <ZoomControls {...view} />
          </div>
          <p className="visually-hidden" role="status">
            {selectedItem && describeItem(selectedItem)}
          </p>
        </main>
        {/* On phones, where the panel is a drawer at the bottom. */}
        <button
          type="button"
          className="primary-button drawer-toggle"
          aria-expanded={isPanelOpen}
          aria-controls="equipment-panel"
          onClick={() => setIsPanelOpen((open) => !open)}
        >
          <Icon name={isPanelOpen ? "done" : "add"} />
          {isPanelOpen ? "Done" : "Add equipment"}
        </button>
      </div>
      {dragPreview && <DragPreview {...dragPreview} />}
    </div>
  );
}
