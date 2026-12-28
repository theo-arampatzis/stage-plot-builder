import { useState } from "react";
import type { StageItem } from "./equipment";
import { getGroupFrame, isSameArrangement } from "./stageGeometry";

/** The frame around several selected items. It keeps its angle while they are turned and moved. */
export function useGroupFrame(selectedItems: StageItem[]) {
  const [before, setBefore] = useState(selectedItems);

  const isSameSelection =
    before.length === selectedItems.length &&
    before.every(({ id }, index) => id === selectedItems[index].id);
  if (!isSameSelection) setBefore(selectedItems);
  if (selectedItems.length < 2) return null;

  // Undo can also change just one of them, and then the frame has to be drawn anew.
  const isKept = isSameSelection && isSameArrangement(before, selectedItems);
  return getGroupFrame(selectedItems, isKept ? before : selectedItems);
}
