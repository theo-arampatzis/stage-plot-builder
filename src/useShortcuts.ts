import { useEffect, useEffectEvent, type Dispatch } from "react";
import { moveItems, rotateItem, rotationStep } from "./stageEditing";
import type { StagePosition } from "./stageGeometry";
import type { StageHistoryAction } from "./stageHistory";

// Centimetres per arrow key press, and with Shift.
const nudge = 5;
const largeNudge = 50;
const arrowDirections: Record<string, StagePosition> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

type ShortcutOptions = {
  /** The selected items, which the editing keys change. */
  itemIds: string[];
  /** During a drag, or while a window is open. */
  isOff: boolean;
  dispatch: Dispatch<StageHistoryAction>;
  onDeselect: () => void;
  onDuplicate: (ids: string[]) => void;
  onRemove: (ids: string[]) => void;
};

function getShortcutKey(event: KeyboardEvent) {
  // Non-Latin layouts report their own letters, so fall back to the physical key.
  const key = /^[a-z]$/i.test(event.key) ? event.key : event.code.replace("Key", "");
  return key.toLowerCase();
}

/** Keyboard shortcuts for undo and redo, and for editing the selected items. */
export function useShortcuts({
  itemIds,
  isOff,
  dispatch,
  onDeselect,
  onDuplicate,
  onRemove,
}: ShortcutOptions) {
  /** Returns whether the key was for undo or redo. */
  function handleHistoryKey(event: KeyboardEvent) {
    if (!(event.ctrlKey || event.metaKey) || event.altKey) return false;

    const key = getShortcutKey(event);
    const isRedo = (key === "z" && event.shiftKey) || (key === "y" && event.ctrlKey);
    if (key !== "z" && !isRedo) return false;

    // The search field keeps its own undo.
    if (event.target instanceof HTMLInputElement && event.target.type === "search") return true;

    // Also replaces the label field's own undo, so a rename is one step.
    event.preventDefault();
    if (!isOff) dispatch({ type: isRedo ? "redo" : "undo" });
    return true;
  }

  function handleEditingKey(event: KeyboardEvent) {
    if (event.target instanceof HTMLInputElement || event.altKey) return;
    // Keys pressed in the channel list or a menu are not for the item on the stage.
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest(".channel-panel, .download-menu, .character-menu")) return;

    if (event.ctrlKey || event.metaKey) {
      if (getShortcutKey(event) !== "d" || event.shiftKey) return;
      // The browser would bookmark the page.
      event.preventDefault();
      if (!event.repeat) onDuplicate(itemIds);
      return;
    }

    const direction = Object.hasOwn(arrowDirections, event.key) ? arrowDirections[event.key] : null;
    if (event.key === "Escape") {
      onDeselect();
    } else if (event.key === "Delete" || event.key === "Backspace") {
      onRemove(itemIds);
    } else if (direction) {
      const step = event.shiftKey ? largeNudge : nudge;
      dispatch({
        type: "change",
        group: `nudge:${itemIds.join()}`,
        update: (plot) =>
          moveItems(plot, itemIds, { x: direction.x * step, y: direction.y * step }),
      });
    } else if (getShortcutKey(event) === "r" && itemIds.length === 1) {
      const [id] = itemIds;
      const degrees = event.shiftKey ? -rotationStep : rotationStep;
      dispatch({
        type: "change",
        group: `rotate:${id}`,
        update: (plot) => rotateItem(plot, id, degrees),
      });
    } else {
      return;
    }
    event.preventDefault();
  }

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (handleHistoryKey(event)) return;
    if (isOff) return;
    if (itemIds.length > 0) handleEditingKey(event);
    // Also ends selecting several items before any is selected.
    else if (event.key === "Escape") onDeselect();
  });

  // Holding a key down is one undo step.
  const handleKeyUp = useEffectEvent((event: KeyboardEvent) => {
    if (itemIds.length === 0 || isOff || event.target instanceof HTMLInputElement) return;
    dispatch({ type: "endGroup" });
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => handleKeyDown(event);
    const onKeyUp = (event: KeyboardEvent) => handleKeyUp(event);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);
}
