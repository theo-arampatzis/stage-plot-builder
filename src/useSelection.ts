import { useState } from "react";
import type { StageItem } from "./equipment";

/** The selected items. Without a keyboard, `isSelectingMany` makes every tap add or remove one. */
export function useSelection(items: StageItem[]) {
  const [ids, setIds] = useState<string[]>([]);
  const [isSelectingMany, setIsSelectingMany] = useState(false);

  function selectOnly(...ids: string[]) {
    setIds(ids);
    setIsSelectingMany(false);
  }

  return {
    // Undo can take a selected item off the stage.
    selectedItems: items.filter(({ id }) => ids.includes(id)),
    isSelectingMany,
    selectOnly,
    /** Selects one item, or adds it to the others, or takes it out again. */
    select(id: string, isAdding: boolean) {
      if (!isAdding && !isSelectingMany) setIds([id]);
      else setIds((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));
    },
    addToSelection(added: string[]) {
      setIds((ids) => [...new Set([...ids, ...added])]);
    },
    /** Selects copies in place of their originals. */
    replaceSelection: setIds,
    toggleSelectingMany() {
      if (isSelectingMany) selectOnly();
      else setIsSelectingMany(true);
    },
  };
}
