import type { StageItem } from "./equipment";

const historyLimit = 100;

export type StageHistory = {
  past: StageItem[][];
  present: StageItem[];
  future: StageItem[][];
  // Consecutive changes with the same group, such as typing a label, undo together.
  group: string | null;
};

export type StageHistoryAction =
  | { type: "change"; update: (items: StageItem[]) => StageItem[]; group?: string }
  | { type: "endGroup" }
  | { type: "undo" }
  | { type: "redo" };

export function createStageHistory(items: StageItem[]): StageHistory {
  return { past: [], present: items, future: [], group: null };
}

function hasSameItems(a: StageItem[], b: StageItem[]) {
  return a.length === b.length && a.every((item, index) => item === b[index]);
}

export function stageHistoryReducer(
  history: StageHistory,
  action: StageHistoryAction,
): StageHistory {
  const { past, present, future, group } = history;

  switch (action.type) {
    case "change": {
      const items = action.update(present);
      if (hasSameItems(items, present)) return history;

      const continuesGroup = action.group !== undefined && action.group === group;
      return {
        past: continuesGroup ? past : [...past, present].slice(-historyLimit),
        present: items,
        future: [],
        group: action.group ?? null,
      };
    }
    case "endGroup":
      return group === null ? history : { ...history, group: null };
    case "undo": {
      const previous = past.at(-1);
      if (!previous) return history;

      return {
        past: past.slice(0, -1),
        present: previous,
        future: [present, ...future],
        group: null,
      };
    }
    case "redo": {
      const [next, ...rest] = future;
      if (!next) return history;

      return { past: [...past, present], present: next, future: rest, group: null };
    }
  }
}
