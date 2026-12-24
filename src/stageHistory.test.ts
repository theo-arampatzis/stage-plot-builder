import { describe, expect, it } from "vitest";
import type { StageItem } from "./equipment";
import { samplePlot, type StagePlot } from "./stagePlot";
import {
  createStageHistory,
  stageHistoryReducer,
  type StageHistory,
  type StageHistoryAction,
} from "./stageHistory";

const mic: StageItem = { id: "mic", kind: "vocal-mic", x: 100, y: 100, label: "Mic" };
const amp: StageItem = { id: "amp", kind: "guitar-amp", x: 200, y: 100, label: "Amp" };

function plotOf(...items: StageItem[]): StagePlot {
  return { ...samplePlot, items };
}

function change(items: StageItem[], group?: string): StageHistoryAction {
  return { type: "change", update: () => plotOf(...items), group };
}

function rename(label: string) {
  return change([{ ...mic, label }], "rename:mic");
}

function run(history: StageHistory, ...actions: StageHistoryAction[]) {
  return actions.reduce(stageHistoryReducer, history);
}

describe("stageHistoryReducer", () => {
  const start = createStageHistory(plotOf(mic));

  it("undoes and redoes a change", () => {
    const added = run(start, change([mic, amp]));
    const undone = run(added, { type: "undo" });

    expect(undone.present).toEqual(plotOf(mic));
    expect(run(undone, { type: "redo" }).present).toEqual(plotOf(mic, amp));
  });

  it("does nothing when there is nothing to undo or redo", () => {
    expect(run(start, { type: "undo" })).toBe(start);
    expect(run(start, { type: "redo" })).toBe(start);
  });

  it("ignores updates that change nothing", () => {
    expect(run(start, change([mic]))).toBe(start);
  });

  it("undoes a new stage size", () => {
    const stage = { width: 1000, height: 500 };
    const resized = run(start, { type: "change", update: (plot) => ({ ...plot, stage }) });

    expect(resized.present.stage).toEqual(stage);
    expect(run(resized, { type: "undo" }).present).toEqual(plotOf(mic));
  });

  it("clears redo after a new change", () => {
    const history = run(start, change([mic, amp]), { type: "undo" }, change([]));

    expect(history.future).toEqual([]);
  });

  it("undoes consecutive changes in a group as one step", () => {
    const history = run(start, rename("M"), rename("My"), rename("My mic"), { type: "undo" });

    expect(history.present).toEqual(plotOf(mic));
  });

  it("starts a new step after a group ends", () => {
    const history = run(start, rename("First"), { type: "endGroup" }, rename("Second"), {
      type: "undo",
    });

    expect(history.present.items[0].label).toBe("First");
  });

  it("starts again when another plot is opened", () => {
    const history = run(start, rename("First"), { type: "open", plot: plotOf(amp) });
    expect(history).toEqual(createStageHistory(plotOf(amp)));
  });

  it("keeps the last 100 steps", () => {
    let history = start;
    for (let x = 1; x <= 101; x++) history = run(history, change([{ ...mic, x }]));

    expect(history.past).toHaveLength(100);
    expect(history.past[0].items[0].x).toBe(1);
  });
});
