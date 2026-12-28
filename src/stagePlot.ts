import type { Channel } from "./channels";
import type { StageItem } from "./equipment";

/** Width and depth in centimetres. */
export type StageSize = { width: number; height: number };

/** The sides that can have an audience too, as seen on the plot. The front always has one. */
export const audienceSides = ["left", "back", "right"] as const;
export type AudienceSide = (typeof audienceSides)[number];

export type StagePlot = {
  name: string;
  stage: StageSize;
  /** In the order of `audienceSides`. */
  audience?: AudienceSide[];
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

export const emptyPlot: StagePlot = {
  name: "",
  stage: { width: 800, height: 500 },
  items: [],
  channels: [],
};

function count(amount: number, name: string) {
  // A no-break space keeps the number and the word on one line.
  return `${amount}\u00a0${name}${amount === 1 ? "" : "s"}`;
}

/** Sums up a plot, such as "8 × 5 m · 9 items · 12 channels". */
export function describePlot({ stage, items, channels }: StagePlot) {
  const size = `${stage.width / 100} × ${stage.height / 100} m`;
  return [size, count(items.length, "item"), count(channels.length, "channel")].join(" · ");
}

/** Names the copy of a plot, shortening a long name to fit. */
export function getCopyName(name: string) {
  const ending = " (copy)";
  const original = name.trim() || "Untitled plot";
  return original.slice(0, plotNameMaxLength - ending.length).trimEnd() + ending;
}
