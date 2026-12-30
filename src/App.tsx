import { useEffect, useReducer, useRef, useState } from "react";
import ChannelList from "./ChannelList";
import type { DownloadFormat } from "./DownloadMenu";
import DragPreview from "./DragPreview";
import EquipmentPalette from "./EquipmentPalette";
import GroupBar from "./GroupBar";
import Icon from "./Icon";
import PeoplePalette from "./PeoplePalette";
import PlotsDialog from "./PlotsDialog";
import SelectionBar from "./SelectionBar";
import StageCanvas from "./StageCanvas";
import StageControls from "./StageControls";
import TemplatesDialog from "./TemplatesDialog";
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
import {
  equipment,
  getNextCharacter,
  isPerson,
  type EquipmentKind,
  type StageItem,
} from "./equipment";
import type { CharacterId } from "./equipment-art/characters";
import type { ItemSize } from "./itemSize";
import { downloadStagePdf } from "./exportPdf";
import { downloadStagePng } from "./exportStage";
import {
  addItem,
  changeCharacter,
  duplicateItems,
  getOverlaps,
  moveItems,
  removeItems,
  reorderItem,
  resizeItem,
  resizeStage,
  rotateItems,
  rotationStep,
  toggleAudience,
  toggleItemLabel,
  turnItems,
} from "./stageEditing";
import { findOpenPosition, type StagePosition } from "./stageGeometry";
import { createStageHistory, stageHistoryReducer } from "./stageHistory";
import { emptyPlot, getCopyName, type AudienceSide, type StagePlot, type StageSize } from "./stagePlot";
import {
  deletePlot,
  loadCurrentPlot,
  loadGridSetting,
  loadPlots,
  saveCurrentPlot,
  saveGridSetting,
  savePlot,
  watchPlots,
  type SavedPlot,
} from "./stageStorage";
import { templates } from "./templates";
import { useEquipmentDrag } from "./useEquipmentDrag";
import { useMediaQuery } from "./useMediaQuery";
import { useSelection } from "./useSelection";
import { useSelectionBox } from "./useSelectionBox";
import { useShortcuts } from "./useShortcuts";
import { useStageView } from "./useStageView";
import { useTurnHandle } from "./useTurnHandle";
import "./App.css";

type Panel = "equipment" | "people" | "channels";

// Screens where the open equipment panel would cover most of the stage.
const sidewaysPhone = "(max-height: 540px) and (min-aspect-ratio: 4/3)";
const smallScreen = `(max-width: 720px), ${sidewaysPhone}`;

/** Tells screen readers what an edit did. Leaves out the label, which is read while typing. */
function describeItem({ kind, x, y, rotation = 0, size }: StageItem) {
  const metres = (centimetres: number) => `${Number((centimetres / 100).toFixed(2))} m`;
  return [
    `${equipment[kind].name}: ${metres(x)} from the left`,
    `${metres(y)} from the back`,
    ...(size ? [`${metres(size.width)} wide and ${metres(size.depth)} deep`] : []),
    ...(rotation === 0 ? [] : [`turned ${rotation}°`]),
  ].join(", ");
}

function listPlots(openId: string, openPlot: StagePlot): SavedPlot[] {
  const saved = loadPlots();
  const isSaved = saved.some(({ id }) => id === openId);
  // An untouched empty stage is open, but not saved.
  return isSaved ? saved : [{ id: openId, plot: openPlot, updatedAt: 0 }, ...saved];
}

export default function App() {
  const [firstPlot] = useState(loadCurrentPlot);
  const [plotId, setPlotId] = useState(firstPlot.id);
  const [history, dispatch] = useReducer(
    stageHistoryReducer,
    firstPlot.plot,
    createStageHistory,
  );
  // The window with all plots is open while this is a list.
  const [plots, setPlots] = useState<SavedPlot[] | null>(null);
  // Whether the window with templates is open, and what choosing one does.
  const [templateUse, setTemplateUse] = useState<"fill" | "create" | null>(null);
  const [canSave, setCanSave] = useState(true);
  const plot = history.present;
  const selection = useSelection(plot.items);
  const { selectedItems, isSelectingMany, selectOnly } = selection;
  const [isPanelOpen, setIsPanelOpen] = useState(
    () => !window.matchMedia(smallScreen).matches,
  );
  const isPhone = useMediaQuery(smallScreen);
  const isSideways = useMediaQuery(sidewaysPhone);
  const [panel, setPanel] = useState<Panel>("equipment");
  // Until one is chosen, every new person is someone else.
  const [chosenCharacter, setChosenCharacter] = useState<CharacterId | null>(null);
  const character = chosenCharacter ?? getNextCharacter(plot.items);
  const [isGridOn, setIsGridOn] = useState(loadGridSetting);
  const [isExporting, setIsExporting] = useState(false);
  const [exportFailed, setExportFailed] = useState(false);
  const stage = useRef<SVGSVGElement>(null);
  const { dragPreview, cancelEquipmentDrag, ...dragHandlers } = useEquipmentDrag({
    stage,
    stageSize: plot.stage,
    selectedItems,
    isSnapping: isGridOn,
    onSelect: selection.select,
    onAdd: addEquipment,
    onMove: moveEquipment,
    onRemove: removeEquipment,
  });
  const { getHandleProps, cancelHandleDrag } = useTurnHandle({
    stage,
    isSnapping: isGridOn,
    onTurn: turnEquipment,
    onTurnEnd: () => dispatch({ type: "endGroup" }),
  });
  const view = useStageView({
    svg: stage,
    plot,
    onPinchStart() {
      cancelEquipmentDrag();
      cancelHandleDrag();
    },
    onTapEmpty() {
      // A tap beside the first item shouldn't end selecting several before it has begun.
      if (!isSelectingMany || selectedItems.length > 0) selectOnly();
    },
  });
  const { box: selectionBox, boxHandlers } = useSelectionBox({
    stage,
    items: plot.items,
    onSelect(ids, isAdding) {
      if (isAdding || isSelectingMany) selection.addToSelection(ids);
      else selectOnly(...ids);
    },
  });
  const isGroup = isSelectingMany || selectedItems.length > 1;
  const selectedItem = isGroup ? undefined : selectedItems.at(0);
  const selectedIds = selectedItems.map(({ id }) => id);
  const draggedIds = (dragPreview?.parts ?? []).flatMap(({ equipment }) =>
    "id" in equipment ? [equipment.id] : [],
  );

  useShortcuts({
    itemIds: selectedIds,
    isOff: dragPreview !== null || plots !== null || templateUse !== null,
    dispatch,
    onDeselect: () => selectOnly(),
    onDuplicate: duplicateEquipment,
    onRemove: removeEquipment,
  });

  useEffect(() => {
    saveCurrentPlot(plotId, plot);
  }, [plotId, plot]);
  useEffect(() => saveGridSetting(isGridOn), [isGridOn]);

  // Follows edits in another tab, which this one would otherwise overwrite.
  useEffect(
    () =>
      watchPlots((id, changed) => {
        if (id === plotId && changed) dispatch({ type: "open", plot: changed });
        setPlots((plots) => plots && listPlots(plotId, plot));
      }),
    [plotId, plot],
  );

  function addEquipment(
    kind: EquipmentKind,
    character: CharacterId | undefined,
    position?: StagePosition,
  ) {
    const { x, y } = position ?? findOpenPosition({ kind }, plot, view.visibleCenter);
    const item: StageItem = {
      id: crypto.randomUUID(),
      kind,
      x,
      y,
      label: equipment[kind].name,
      ...(character && { character }),
    };

    dispatch({ type: "change", update: (plot) => addItem(plot, item) });
    selectOnly(item.id);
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

  function moveEquipment(ids: string[], shift: StagePosition) {
    dispatch({ type: "change", update: (plot) => moveItems(plot, ids, shift) });
    if (!isSelectingMany) selectOnly(...ids);
  }

  function changeEquipmentCharacter(id: string, character: CharacterId) {
    dispatch({ type: "change", update: (plot) => changeCharacter(plot, id, character) });
  }

  function resizeEquipment(id: string, size: ItemSize) {
    dispatch({ type: "change", update: (plot) => resizeItem(plot, id, size) });
  }

  function rotateEquipment(ids: string[], degrees: number) {
    dispatch({ type: "change", update: (plot) => rotateItems(plot, ids, degrees) });
  }

  function turnEquipment(items: StageItem[], degrees: number) {
    dispatch({
      type: "change",
      group: `turn:${items.map(({ id }) => id).join()}`,
      update: (plot) => turnItems(plot, items, degrees),
    });
  }

  function changeStageSize(size: StageSize) {
    dispatch({ type: "change", update: (plot) => resizeStage(plot, size) });
  }

  function changeAudience(side: AudienceSide) {
    dispatch({ type: "change", update: (plot) => toggleAudience(plot, side) });
  }

  function duplicateEquipment(ids: string[]) {
    const newIds = new Map(ids.map((id) => [id, crypto.randomUUID()]));
    dispatch({ type: "change", update: (plot) => duplicateItems(plot, newIds) });
    selection.replaceSelection([...newIds.values()]);
  }

  function reorderEquipment(id: string, place: "front" | "back") {
    dispatch({ type: "change", update: (plot) => reorderItem(plot, id, place) });
  }

  function toggleEquipmentLabel(id: string) {
    dispatch({ type: "change", update: (plot) => toggleItemLabel(plot, id) });
  }

  function removeEquipment(ids: string[]) {
    dispatch({ type: "change", update: (plot) => removeItems(plot, ids) });
    // The focused item or button disappears, so keep the keyboard at the stage.
    stage.current?.focus({ preventScroll: true });
    if (!isSelectingMany && ids.some((id) => selectedIds.includes(id))) selectOnly();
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

  function openPanel(panel: Panel) {
    setPanel(panel);
    setIsPanelOpen(true);
  }

  function showPlots() {
    setCanSave(saveCurrentPlot(plotId, plot));
    setPlots(listPlots(plotId, plot));
  }

  function openPlot(id: string, plot: StagePlot) {
    setPlotId(id);
    dispatch({ type: "open", plot });
    setChosenCharacter(null);
    selectOnly();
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

  function clearStage() {
    if (!window.confirm("Remove everything from the stage and the channel list?")) return;

    // A template's name no longer fits, but a name that the user typed does.
    const isTemplateName = templates.some((template) => template.plot.name === plot.name);
    const name = isTemplateName ? "" : plot.name;
    dispatch({ type: "change", update: (plot) => ({ ...plot, name, items: [], channels: [] }) });
    selectOnly();
  }

  /** Fills the open, empty plot with a template. */
  function applyTemplate(template: StagePlot) {
    dispatch({
      type: "change",
      update: ({ name, audience }) => ({
        ...template,
        ...(audience && { audience }),
        name: name.trim() ? name : template.name,
      }),
    });
    view.showAll();
    return true;
  }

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

  function finishEditing() {
    // The button for this disappears, so the keyboard returns to the stage.
    stage.current?.focus({ preventScroll: true });
    selectOnly();
  }

  const editingBar = isGroup ? (
    <GroupBar
      count={selectedItems.length}
      canRotate={{
        left: rotateItems(plot, selectedIds, -rotationStep) !== plot,
        right: rotateItems(plot, selectedIds, rotationStep) !== plot,
      }}
      onRotate={(degrees) => rotateEquipment(selectedIds, degrees)}
      onDuplicate={() => duplicateEquipment(selectedIds)}
      onDelete={() => removeEquipment(selectedIds)}
      onDone={finishEditing}
    />
  ) : selectedItem ? (
    <SelectionBar
      item={selectedItem}
      overlaps={getOverlaps(plot, selectedItem)}
      onRename={renameEquipment}
      onRenameEnd={() => dispatch({ type: "endGroup" })}
      onChangeCharacter={changeEquipmentCharacter}
      onResize={resizeEquipment}
      onRotate={(id, degrees) => rotateEquipment([id], degrees)}
      onDuplicate={(id) => duplicateEquipment([id])}
      onReorder={reorderEquipment}
      onToggleLabel={toggleEquipmentLabel}
      onDelete={(id) => removeEquipment([id])}
      onDone={isPhone ? finishEditing : undefined}
    />
  ) : null;

  // Exactly over the stage, so its message fits inside. Zoomed in, the stage can be off the screen.
  const { area, zoom } = view;
  const emptyStagePlace =
    zoom === 1 && area.pixel > 0
      ? {
          left: -area.x / area.pixel,
          top: -area.y / area.pixel,
          width: plot.stage.width / area.pixel,
          height: plot.stage.height / area.pixel,
        }
      : { inset: 0 };

  const cardProps = {
    ...dragHandlers,
    character,
    onAdd: (kind: EquipmentKind) => addEquipment(kind, isPerson(kind) ? character : undefined),
  };

  const stageTools = (
    <div className="stage-tools">
      <ZoomControls {...view} />
      <button
        type="button"
        className="select-button"
        title="Select several items. With a mouse, drag a box around them instead."
        aria-pressed={isSelectingMany}
        onClick={selection.toggleSelectingMany}
      >
        <Icon name="select" />
        <span className="select-text">Select several</span>
      </button>
    </div>
  );

  return (
    <div
      className={`app${isPanelOpen ? " panel-open" : ""}${isPanelOpen && panel === "channels" ? " channels-open" : ""}`}
    >
      <TopBar
        plot={plot}
        isPhone={isPhone}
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
        canClear={plot.items.length > 0 || plot.channels.length > 0}
        onClear={clearStage}
        onResize={changeStageSize}
        onToggleAudience={changeAudience}
        isExporting={isExporting}
        onExport={exportPlot}
      />
      <div className="workspace">
        <aside
          id="side-panel"
          className="side-panel"
          aria-label="Side panel"
          hidden={!isPanelOpen}
        >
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
              aria-pressed={panel === "people"}
              onClick={() => setPanel("people")}
            >
              <Icon name="people" />
              People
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
            {isSideways && (
              <button type="button" className="primary-button" onClick={() => setIsPanelOpen(false)}>
                Done
              </button>
            )}
          </div>
          {/* Stays in the page while hidden, to keep its search and category. */}
          <EquipmentPalette
            {...cardProps}
            hidden={panel !== "equipment"}
          />
          {panel === "people" && (
            <PeoplePalette {...cardProps} onChooseCharacter={setChosenCharacter} />
          )}
          {panel === "channels" && (
            <ChannelList
              plot={plot}
              selectedId={selectedItem?.id ?? null}
              onSelectItem={(id) => selectOnly(id)}
              onAdd={addEmptyChannel}
              onEdit={changeChannelText}
              onEditEnd={() => dispatch({ type: "endGroup" })}
              onMove={(id, index) => changeChannels((plot) => moveChannel(plot, id, index))}
              onRemove={(id) => changeChannels((plot) => removeChannel(plot, id))}
              onToggleInImage={() => changeChannels(toggleChannelsInImage)}
            />
          )}
        </aside>
        <main className="stage-area">
          {!isPhone && (editingBar ?? (
            <div className="selection-bar">
              <p>Select an item on the stage to edit it.</p>
              <StageControls
                plot={plot}
                onResize={changeStageSize}
                onToggleAudience={changeAudience}
              />
            </div>
          ))}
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
              selectedItems={selectedItems}
              draggedIds={draggedIds}
              onSelect={selection.select}
              selectionBox={selectionBox}
              boxHandlers={boxHandlers}
              getHandleProps={getHandleProps}
              view={view}
            />
            {plot.items.length === 0 && !dragPreview && (
              <div className="empty-stage" style={emptyStagePlace}>
                <div>
                  <h2>Start your stage plot</h2>
                  <p>Add equipment, or start from a template.</p>
                  <button type="button" onClick={() => {
                      // This button disappears, so the keyboard returns to the stage afterwards.
                      stage.current?.focus({ preventScroll: true });
                      setTemplateUse("fill");
                    }}>
                    <Icon name="plots" />
                    Choose a template
                  </button>
                </div>
              </div>
            )}
            {(!isPhone || (!isSideways && !isPanelOpen)) && stageTools}
          </div>
          <p className="visually-hidden" role="status">
            {isGroup && `${selectedItems.length} items selected`}
            {selectedItem && describeItem(selectedItem)}
          </p>
        </main>
        {/* On phones: what can be done now, below the stage or beside it. */}
        {isPhone && !(isSideways && isPanelOpen) && (
          <div className="phone-dock">
            {isPanelOpen ? (
              <button type="button" className="primary-button" onClick={() => setIsPanelOpen(false)}>
                <Icon name="done" />
                Done
              </button>
            ) : (
              editingBar ?? (
                <div className="phone-actions">
                  <button
                    type="button"
                    className="primary-button"
                    onClick={() => openPanel("equipment")}
                  >
                    <Icon name="add" />
                    Equipment
                  </button>
                  <button
                    type="button"
                    className="primary-button"
                    onClick={() => openPanel("people")}
                  >
                    <Icon name="people" />
                    People
                  </button>
                  <button type="button" onClick={() => openPanel("channels")}>
                    <Icon name="channels" />
                    <span>
                      Channels <span className="count">{plot.channels.length}</span>
                    </span>
                  </button>
                </div>
              )
            )}
            {isSideways && stageTools}
          </div>
        )}
      </div>
      {plots && (
        <PlotsDialog
          plots={plots}
          currentId={plotId}
          canSave={canSave}
          onOpen={openSavedPlot}
          onCreateEmpty={() => createPlot(emptyPlot)}
          onShowTemplates={() => setTemplateUse("create")}
          onRename={renameSavedPlot}
          onRenameEnd={() => dispatch({ type: "endGroup" })}
          onCopy={copyPlot}
          onDelete={deleteSavedPlot}
          onClose={() => setPlots(null)}
        />
      )}
      {templateUse && (
        <TemplatesDialog
          onChoose={templateUse === "fill" ? applyTemplate : createPlot}
          onClose={() => setTemplateUse(null)}
        />
      )}
      {dragPreview && <DragPreview {...dragPreview} />}
    </div>
  );
}
