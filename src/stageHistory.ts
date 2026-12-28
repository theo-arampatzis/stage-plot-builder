import type { StagePlot } from "./stagePlot";

const historyLimit = 100;

export type StageHistory = {
  past: StagePlot[];
  present: StagePlot;
  future: StagePlot[];
  // Consecutive changes with the same group, such as typing a label, undo together.
  group: string | null;
};

export type StageHistoryAction =
  | { type: "change"; update: (plot: StagePlot) => StagePlot; group?: string }
  /** Starts a new history for another plot. */
  | { type: "open"; plot: StagePlot }
  | { type: "endGroup" }
  | { type: "undo" }
  | { type: "redo" };

export function createStageHistory(plot: StagePlot): StageHistory {
  return { past: [], present: plot, future: [], group: null };
}

function hasSameEntries<Entry>(a: Entry[], b: Entry[]) {
  return a.length === b.length && a.every((entry, index) => entry === b[index]);
}

function isSamePlot(a: StagePlot, b: StagePlot) {
  return (
    a.name === b.name &&
    a.stage.width === b.stage.width &&
    a.stage.height === b.stage.height &&
    hasSameEntries(a.audience ?? [], b.audience ?? []) &&
    !a.channelsHidden === !b.channelsHidden &&
    hasSameEntries(a.items, b.items) &&
    hasSameEntries(a.channels, b.channels)
  );
}

export function stageHistoryReducer(
  history: StageHistory,
  action: StageHistoryAction,
): StageHistory {
  const { past, present, future, group } = history;

  switch (action.type) {
    case "change": {
      const plot = action.update(present);
      if (isSamePlot(plot, present)) return history;

      const continuesGroup = action.group !== undefined && action.group === group;
      return {
        past: continuesGroup ? past : [...past, present].slice(-historyLimit),
        present: plot,
        future: [],
        group: action.group ?? null,
      };
    }
    case "open":
      return createStageHistory(action.plot);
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
