import { useEffect, useReducer, useRef, useState } from "react";
import ChannelList from "./ChannelList";
import type { DownloadFormat } from "./DownloadMenu";
import DragPreview from "./DragPreview";
import EquipmentPalette from "./EquipmentPalette";
import Icon from "./Icon";
import PlotsDialog from "./PlotsDialog";
import SelectionBar from "./SelectionBar";
import StageCanvas from "./StageCanvas";
import StageSizeControls from "./StageSizeControls";
import TopBar from "./TopBar";
import ZoomControls from "./ZoomControls";
import {
  addChannel,
  editChannel,
  moveChannel,
  removeChannel,
  toggleChannelsInImage,
  type ChannelText,
} from "./channels";
import { equipment, type EquipmentKind, type StageItem } from "./equipment";
import { downloadStagePdf } from "./exportPdf";
import { downloadStagePng } from "./exportStage";
import {
  addItem,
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
import { emptyPlot, getCopyName, samplePlot, type StagePlot, type StageSize } from "./stagePlot";
import {
  deletePlot,
  loadCurrentPlot,
  loadGridSetting,
  loadPlots,
  saveCurrentPlot,
  saveGridSetting,
  savePlot,
  type SavedPlot,
} from "./stageStorage";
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
  const [firstPlot] = useState(loadCurrentPlot);
  const [plotId, setPlotId] = useState(firstPlot.id);
  const [history, dispatch] = useReducer(
    stageHistoryReducer,
    firstPlot.plot,
    createStageHistory,
  );
  // The window with all plots is open while this is a list.
  const [plots, setPlots] = useState<SavedPlot[] | null>(null);
  const [canSave, setCanSave] = useState(true);
  const plot = history.present;
  const [isPanelOpen, setIsPanelOpen] = useState(
    () => !window.matchMedia(smallScreen).matches,
  );
  const [panel, setPanel] = useState<"equipment" | "channels">("equipment");
  const [isGridOn, setIsGridOn] = useState(loadGridSetting);
  const [isExporting, setIsExporting] = useState(false);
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

  const isChoosingPlot = plots !== null;

  useEffect(() => {
    saveCurrentPlot(plotId, plot);
  }, [plotId, plot]);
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
      if (!isDragging && !isChoosingPlot) dispatch({ type: isRedo ? "redo" : "undo" });
    }

    window.addEventListener("keydown", handleHistoryShortcut);
    return () => window.removeEventListener("keydown", handleHistoryShortcut);
  }, [isDragging, isChoosingPlot]);

  function addEquipment(kind: EquipmentKind, position?: StagePosition) {
    const { x, y } = position ?? findOpenPosition({ kind }, plot, view.visibleCenter);
    const item: StageItem = {
      id: crypto.randomUUID(),
      kind,
      x,
      y,
      label: equipment[kind].name,
    };

    dispatch({ type: "change", update: (plot) => addItem(plot, item) });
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

  function changeChannelText(id: string, field: ChannelText, text: string) {
    dispatch({
      type: "change",
      group: `channel-${field}:${id}`,
      update: (plot) => editChannel(plot, id, field, text),
    });
  }

  function changeChannels(update: (plot: StagePlot) => StagePlot) {
    dispatch({ type: "change", update });
  }

  function addEmptyChannel() {
    const id = crypto.randomUUID();
    changeChannels((plot) => addChannel(plot, id));
  }

  function openPanel(panel: "equipment" | "channels") {
    setPanel(panel);
    setIsPanelOpen(true);
  }

  function showPlots() {
    setCanSave(saveCurrentPlot(plotId, plot));
    const saved = loadPlots();
    const isSaved = saved.some(({ id }) => id === plotId);
    // An untouched sample is open, but not saved.
    setPlots(isSaved ? saved : [{ id: plotId, plot, updatedAt: 0 }, ...saved]);
  }

  function openPlot(id: string, plot: StagePlot) {
    setPlotId(id);
    dispatch({ type: "open", plot });
    setSelectedId(null);
    setExportFailed(false);
    view.showAll();
  }

  /** Asks first when the open plot would be lost, because the browser can't save it. */
  function canLeavePlot() {
    return (
      saveCurrentPlot(plotId, plot) ||
      window.confirm("The open plot can't be saved and will be lost. Continue?")
    );
  }

  function openSavedPlot(id: string) {
    if (id === plotId) return true;

    const saved = plots?.find((saved) => saved.id === id);
    if (!saved || !canLeavePlot()) return false;

    openPlot(id, saved.plot);
    return true;
  }

  function createPlot(plot: StagePlot) {
    if (!canLeavePlot()) return false;

    const id = crypto.randomUUID();
    savePlot(id, plot);
    openPlot(id, plot);
    return true;
  }

  function renameSavedPlot(id: string, name: string) {
    const saved = plots?.find((saved) => saved.id === id);
    if (!saved) return;

    const plot = { ...saved.plot, name };
    if (id === plotId) renamePlot(name);
    else setCanSave(savePlot(id, plot));
    setPlots((plots) => plots && plots.map((other) => (other.id === id ? { ...other, plot } : other)));
  }

  function copyPlot(id: string) {
    const saved = plots?.find((saved) => saved.id === id);
    if (!saved) return;

    const plot = { ...saved.plot, name: getCopyName(saved.plot.name) };
    const copy = { id: crypto.randomUUID(), plot, updatedAt: Date.now() };
    const isStored = savePlot(copy.id, plot);
    setCanSave(isStored);
    if (!isStored) return;

    setPlots(
      (plots) => plots && plots.flatMap((other) => (other.id === id ? [other, copy] : [other])),
    );
  }

  function deleteSavedPlot(id: string) {
    deletePlot(id);
    const others = (plots ?? []).filter((other) => other.id !== id);
    if (id !== plotId) {
      setPlots(others);
      return;
    }

    // There is always an open plot, so go to the next one, or to an empty stage.
    const next = others[0] ?? { id: crypto.randomUUID(), plot: emptyPlot, updatedAt: 0 };
    openPlot(next.id, next.plot);
    setPlots(others.length > 0 ? others : [next]);
  }

  function resetStage() {
    if (!window.confirm("Replace this stage with the sample setup?")) return;

    dispatch({ type: "change", update: ({ name }) => ({ ...samplePlot, name }) });
    setSelectedId(null);
  }

  useEffect(() => {
    if (activeId === null || isDragging || isChoosingPlot) return;
    const id = activeId;

    function handleEditingShortcut(event: KeyboardEvent) {
      if (event.target instanceof HTMLInputElement || event.altKey) return;
      // Keys pressed in the channel list or a menu are not for the item on the stage.
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(".channel-panel, .download-menu")) return;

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
  }, [activeId, isDragging, isChoosingPlot]);

  async function exportPlot(format: DownloadFormat) {
    if (!stage.current) return;

    setExportFailed(false);
    setIsExporting(true);
    try {
      if (format === "pdf") await downloadStagePdf(stage.current, plot);
      else await downloadStagePng(stage.current, plot);
    } catch {
      setExportFailed(true);
    }
    setIsExporting(false);
  }

  return (
    <div
      className={`app${isPanelOpen ? " panel-open" : ""}${isPanelOpen && panel === "channels" ? " channels-open" : ""}`}
    >
      <TopBar
        plotName={plot.name}
        isPanelOpen={isPanelOpen}
        isGridOn={isGridOn}
        canUndo={history.past.length > 0}
        canRedo={history.future.length > 0}
        onRenamePlot={renamePlot}
        onRenamePlotEnd={() => dispatch({ type: "endGroup" })}
        onOpenPlots={showPlots}
        onTogglePanel={() => setIsPanelOpen((open) => !open)}
        onToggleGrid={() => setIsGridOn((on) => !on)}
        onUndo={() => dispatch({ type: "undo" })}
        onRedo={() => dispatch({ type: "redo" })}
        onReset={resetStage}
        isExporting={isExporting}
        onExport={exportPlot}
      />
      <div className="workspace">
        <div id="side-panel" className="side-panel" hidden={!isPanelOpen}>
          <div className="panel-tabs" role="group" aria-label="Panel">
            <button
              type="button"
              aria-pressed={panel === "equipment"}
              onClick={() => setPanel("equipment")}
            >
              <Icon name="add" />
              Equipment
            </button>
            <button
              type="button"
              aria-pressed={panel === "channels"}
              onClick={() => setPanel("channels")}
            >
              <Icon name="channels" />
              Channels
              <span className="count">{plot.channels.length}</span>
            </button>
          </div>
          {/* Stays in the page while hidden, to keep its search and category. */}
          <EquipmentPalette
            {...dragHandlers}
            hidden={panel !== "equipment"}
            onAdd={addEquipment}
          />
          {panel === "channels" && (
            <ChannelList
              plot={plot}
              selectedId={selectedId}
              onSelectItem={setSelectedId}
              onAdd={addEmptyChannel}
              onEdit={changeChannelText}
              onEditEnd={() => dispatch({ type: "endGroup" })}
              onMove={(id, index) => changeChannels((plot) => moveChannel(plot, id, index))}
              onRemove={(id) => changeChannels((plot) => removeChannel(plot, id))}
              onToggleInImage={() => changeChannels(toggleChannelsInImage)}
            />
          )}
        </div>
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
              The file couldn't be created. Please try again.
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
        {/* On upright phones, where the panel opens from the bottom. */}
        <div className="phone-actions">
          {isPanelOpen ? (
            <button type="button" className="primary-button" onClick={() => setIsPanelOpen(false)}>
              <Icon name="done" />
              Done
            </button>
          ) : (
            <>
              <button
                type="button"
                className="primary-button"
                onClick={() => openPanel("equipment")}
              >
                <Icon name="add" />
                Add equipment
              </button>
              <button type="button" onClick={() => openPanel("channels")}>
                <Icon name="channels" />
                Channels
                <span className="count">{plot.channels.length}</span>
              </button>
            </>
          )}
        </div>
      </div>
      {plots && (
        <PlotsDialog
          plots={plots}
          currentId={plotId}
          canSave={canSave}
          onOpen={openSavedPlot}
          onCreate={createPlot}
          onRename={renameSavedPlot}
          onRenameEnd={() => dispatch({ type: "endGroup" })}
          onCopy={copyPlot}
          onDelete={deleteSavedPlot}
          onClose={() => setPlots(null)}
        />
      )}
      {dragPreview && <DragPreview {...dragPreview} />}
    </div>
  );
}
