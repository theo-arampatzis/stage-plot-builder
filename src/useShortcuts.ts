import { useEffect, useEffectEvent, type Dispatch } from "react";
import { nudgeItem, resizeItem, rotateItem, rotationStep, scaleStep } from "./stageEditing";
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
  /** The selected item, which the editing keys change. */
  itemId: string | null;
  /** During a drag, or while a window is open. */
  isOff: boolean;
  dispatch: Dispatch<StageHistoryAction>;
  onDeselect: () => void;
  onDuplicate: (id: string) => void;
  onRemove: (id: string) => void;
};

function getShortcutKey(event: KeyboardEvent) {
  // Non-Latin layouts report their own letters, so fall back to the physical key.
  const key = /^[a-z]$/i.test(event.key) ? event.key : event.code.replace("Key", "");
  return key.toLowerCase();
}

/** Keyboard shortcuts for undo and redo, and for editing the selected item. */
export function useShortcuts({
  itemId,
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

  function handleEditingKey(event: KeyboardEvent, id: string) {
    if (event.target instanceof HTMLInputElement || event.altKey) return;
    // Keys pressed in the channel list or a menu are not for the item on the stage.
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest(".channel-panel, .download-menu")) return;

    if (event.ctrlKey || event.metaKey) {
      if (getShortcutKey(event) !== "d" || event.shiftKey) return;
      // The browser would bookmark the page.
      event.preventDefault();
      if (!event.repeat) onDuplicate(id);
      return;
    }

    const direction = Object.hasOwn(arrowDirections, event.key) ? arrowDirections[event.key] : null;
    if (event.key === "Escape") {
      onDeselect();
    } else if (event.key === "Delete" || event.key === "Backspace") {
      onRemove(id);
    } else if (direction) {
      const step = event.shiftKey ? largeNudge : nudge;
      dispatch({
        type: "change",
        group: `nudge:${id}`,
        update: (plot) => nudgeItem(plot, id, direction.x * step, direction.y * step),
      });
    } else if (getShortcutKey(event) === "r") {
      const degrees = event.shiftKey ? -rotationStep : rotationStep;
      dispatch({
        type: "change",
        group: `rotate:${id}`,
        update: (plot) => rotateItem(plot, id, degrees),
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

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (handleHistoryKey(event)) return;
    if (itemId !== null && !isOff) handleEditingKey(event, itemId);
  });

  // Holding a key down is one undo step.
  const handleKeyUp = useEffectEvent((event: KeyboardEvent) => {
    if (itemId === null || isOff || event.target instanceof HTMLInputElement) return;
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
