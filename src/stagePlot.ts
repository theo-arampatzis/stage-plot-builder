import { createChannels, type Channel } from "./channels";
import { initialStageItems, type StageItem } from "./equipment";

/** Width and depth in centimetres. */
export type StageSize = { width: number; height: number };

export type StagePlot = {
  name: string;
  stage: StageSize;
  items: StageItem[];
  channels: Channel[];
  /** Leaves the channel list out of the downloaded files. */
  channelsHidden?: boolean;
};

export const plotNameMaxLength = 60;

/** Limits and steps in centimetres. */
export const stageSizeLimits = {
  width: { min: 300, max: 2000 },
  height: { min: 200, max: 1200 },
  step: 50,
};

export const samplePlot: StagePlot = {
  name: "",
  stage: { width: 800, height: 500 },
  items: initialStageItems,
  channels: createChannels(initialStageItems),
};

export const emptyPlot: StagePlot = { name: "", stage: samplePlot.stage, items: [], channels: [] };

/** Names the copy of a plot, shortening a long name to fit. */
export function getCopyName(name: string) {
  const ending = " (copy)";
  const original = name.trim() || "Untitled plot";
  return original.slice(0, plotNameMaxLength - ending.length).trimEnd() + ending;
}
