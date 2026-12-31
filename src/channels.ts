import { equipment, type EquipmentKind, type StageItem } from "./equipment";
import type { StagePlot } from "./stagePlot";

/** One line of the channel list: something the sound engineer connects to the desk. */
export type Channel = {
  id: string;
  /** The item on the stage that it belongs to, if any. */
  itemId?: string;
  /** Without a name of its own, a channel is called after its item, plus this. */
  suffix?: string;
  name?: string;
  /** The microphone or box that it is connected with. */
  connection: string;
  notes: string;
};

export type ChannelText = "name" | "connection" | "notes";

export const channelTextLimits: Record<ChannelText, number> = {
  name: 44,
  connection: 30,
  notes: 60,
};

export const channelLimit = 200;

export const connectionSuggestions = [
  "Vocal mic",
  "Instrument mic",
  "Kick mic",
  "Condenser, 48V",
  "Wireless mic",
  "DI box",
  "Line",
];

type ItemChannels = {
  /** Place in the usual order: drums, bass, guitars, keys, strings, winds, playback, other mics, vocals. */
  order: number;
  channels: Pick<Channel, "name" | "suffix" | "connection">[];
};

const condenser = "Condenser, 48V";

const stereoDi = [
  { suffix: "L", connection: "DI box" },
  { suffix: "R", connection: "DI box" },
];

const pairOfMics = [
  { suffix: "L", connection: "Instrument mic" },
  { suffix: "R", connection: "Instrument mic" },
];

const stereoMics = [
  { suffix: "L", connection: condenser },
  { suffix: "R", connection: condenser },
];

// Items without an entry need no channel. An electric guitar is heard through its amp, and a
// DI box belongs to the instrument that is connected to it.
const itemChannels: Partial<Record<EquipmentKind, ItemChannels>> = {
  "drum-kit": {
    order: 0,
    channels: [
      { name: "Kick", connection: "Kick mic" },
      { name: "Snare", connection: "Instrument mic" },
      { name: "Hi-hat", connection: condenser },
      { name: "Tom 1", connection: "Instrument mic" },
      { name: "Tom 2", connection: "Instrument mic" },
      { name: "Floor tom", connection: "Instrument mic" },
      { name: "Overhead L", connection: condenser },
      { name: "Overhead R", connection: condenser },
    ],
  },
  "jazz-kit": {
    order: 0,
    channels: [
      { name: "Kick", connection: "Kick mic" },
      { name: "Snare", connection: "Instrument mic" },
      { name: "Overhead L", connection: condenser },
      { name: "Overhead R", connection: condenser },
    ],
  },
  "metal-kit": {
    order: 0,
    channels: [
      { name: "Kick L", connection: "Kick mic" },
      { name: "Kick R", connection: "Kick mic" },
      { name: "Snare", connection: "Instrument mic" },
      { name: "Hi-hat", connection: condenser },
      { name: "Tom 1", connection: "Instrument mic" },
      { name: "Tom 2", connection: "Instrument mic" },
      { name: "Tom 3", connection: "Instrument mic" },
      { name: "Floor tom", connection: "Instrument mic" },
      { name: "Overhead L", connection: condenser },
      { name: "Overhead R", connection: condenser },
    ],
  },
  "electronic-drum-kit": { order: 0, channels: stereoDi },
  "sampling-pad": { order: 0, channels: stereoDi },
  "hand-pad": { order: 1, channels: stereoDi },
  cajon: { order: 1, channels: [{ connection: "Instrument mic" }] },
  congas: { order: 1, channels: [{ connection: "Instrument mic" }] },
  bongos: { order: 1, channels: [{ connection: "Instrument mic" }] },
  darbuka: { order: 1, channels: [{ connection: "Instrument mic" }] },
  bendir: { order: 1, channels: [{ connection: "Instrument mic" }] },
  "frame-drum": { order: 1, channels: [{ connection: "Instrument mic" }] },
  tabla: { order: 1, channels: pairOfMics },
  udu: { order: 1, channels: [{ connection: "Instrument mic" }] },
  timbales: { order: 1, channels: [{ connection: "Instrument mic" }] },
  rototoms: { order: 1, channels: [{ connection: "Instrument mic" }] },
  timpani: { order: 1, channels: pairOfMics },
  marimba: { order: 1, channels: stereoMics },
  vibraphone: { order: 1, channels: stereoMics },
  xylophone: { order: 1, channels: [{ connection: "Instrument mic" }] },
  glockenspiel: { order: 1, channels: [{ connection: "Instrument mic" }] },
  "tubular-bells": { order: 1, channels: [{ connection: "Instrument mic" }] },
  gong: { order: 1, channels: [{ connection: "Instrument mic" }] },
  tambourine: { order: 1, channels: [{ connection: "Instrument mic" }] },
  maracas: { order: 1, channels: [{ connection: "Instrument mic" }] },
  cabasa: { order: 1, channels: [{ connection: "Instrument mic" }] },
  guiro: { order: 1, channels: [{ connection: "Instrument mic" }] },
  cowbell: { order: 1, channels: [{ connection: "Instrument mic" }] },
  "wood-block": { order: 1, channels: [{ connection: "Instrument mic" }] },
  triangle: { order: 1, channels: [{ connection: "Instrument mic" }] },
  castanets: { order: 1, channels: [{ connection: "Instrument mic" }] },
  "bass-amp": { order: 2, channels: [{ connection: "DI box" }] },
  "double-bass": { order: 2, channels: [{ connection: "DI box" }] },
  "guitar-amp": { order: 3, channels: [{ connection: "Instrument mic" }] },
  "guitar-stack": { order: 3, channels: [{ connection: "Instrument mic" }] },
  "acoustic-guitar": { order: 4, channels: [{ connection: "DI box" }] },
  "classical-guitar": { order: 4, channels: [{ connection: "DI box" }] },
  "acoustic-guitarist": { order: 4, channels: [{ connection: "DI box" }] },
  bouzouki: { order: 4, channels: [{ connection: "DI box" }] },
  banjo: { order: 4, channels: [{ connection: "DI box" }] },
  "stage-keyboard": { order: 5, channels: stereoDi },
  synthesizer: { order: 5, channels: stereoDi },
  "slider-synth": { order: 5, channels: [{ connection: "DI box" }] },
  "patch-synth": { order: 5, channels: [{ connection: "DI box" }] },
  "semi-modular-synth": { order: 5, channels: [{ connection: "DI box" }] },
  "vintage-mono-synth": { order: 5, channels: [{ connection: "DI box" }] },
  "red-synth": { order: 5, channels: stereoDi },
  "desktop-synth": { order: 5, channels: stereoDi },
  "analog-poly-synth": { order: 5, channels: stereoDi },
  "eighties-poly-synth": { order: 5, channels: stereoDi },
  "classic-poly-synth": { order: 5, channels: stereoDi },
  "wooden-poly-synth": { order: 5, channels: [{ connection: "DI box" }] },
  "digital-synth": { order: 5, channels: [{ connection: "DI box" }] },
  workstation: { order: 5, channels: stereoDi },
  "drawbar-organ": { order: 5, channels: stereoDi },
  keytar: { order: 5, channels: [{ connection: "DI box" }] },
  "electric-piano": { order: 5, channels: stereoDi },
  theremin: { order: 5, channels: [{ connection: "DI box" }] },
  "grand-piano": { order: 5, channels: stereoMics },
  accordion: {
    order: 6,
    channels: [
      { suffix: "keys", connection: "Instrument mic" },
      { suffix: "bass", connection: "Instrument mic" },
    ],
  },
  violin: { order: 7, channels: [{ connection: "DI box" }] },
  cello: { order: 7, channels: [{ connection: "DI box" }] },
  harp: { order: 7, channels: [{ connection: condenser }] },
  saxophone: { order: 8, channels: [{ connection: "Instrument mic" }] },
  trumpet: { order: 8, channels: [{ connection: "Instrument mic" }] },
  trombone: { order: 8, channels: [{ connection: "Instrument mic" }] },
  flute: { order: 8, channels: [{ connection: "Instrument mic" }] },
  clarinet: { order: 8, channels: [{ connection: "Instrument mic" }] },
  laptop: { order: 9, channels: stereoDi },
  "instrument-mic": { order: 10, channels: [{ connection: "Instrument mic" }] },
  "vocal-mic": { order: 11, channels: [{ connection: "Vocal mic" }] },
  "straight-mic": { order: 11, channels: [{ connection: "Vocal mic" }] },
  "wireless-mic": { order: 11, channels: [{ connection: "Wireless mic" }] },
  singer: { order: 11, channels: [{ connection: "Vocal mic" }] },
};

function getOrder(channel: Channel, items: StageItem[]) {
  const item = items.find(({ id }) => id === channel.itemId);
  return item && itemChannels[item.kind]?.order;
}

/** Puts an item's channels after the others of its sort, wherever the user has moved those. */
function insertChannels(
  channels: Channel[],
  added: Channel[],
  item: StageItem,
  items: StageItem[],
) {
  const order = itemChannels[item.kind]?.order;
  if (order === undefined || added.length === 0) return channels;

  const orders = channels.map((channel) => getOrder(channel, items));
  const before = orders.findLastIndex((other) => other !== undefined && other <= order);
  const after = orders.findIndex((other) => other !== undefined && other > order);
  const index = before >= 0 ? before + 1 : after >= 0 ? after : channels.length;
  return channels.toSpliced(index, 0, ...added);
}

/** Adds the usual channels of a new item. */
export function addItemChannels(channels: Channel[], item: StageItem, items: StageItem[]) {
  const added = (itemChannels[item.kind]?.channels ?? []).map((channel, index) => ({
    ...channel,
    id: `${item.id}:${index}`,
    itemId: item.id,
    notes: "",
  }));
  return insertChannels(channels, added, item, items);
}

/** Gives the copy of an item the same channels as the original has now. */
export function copyItemChannels(
  channels: Channel[],
  originalId: string,
  copy: StageItem,
  items: StageItem[],
) {
  const added = channels
    .filter(({ itemId }) => itemId === originalId)
    .map((channel, index) => ({ ...channel, id: `${copy.id}:${index}`, itemId: copy.id }));
  return insertChannels(channels, added, copy, items);
}

export function createChannels(items: StageItem[]) {
  return items.reduce<Channel[]>(
    (channels, item) => addItemChannels(channels, item, items),
    [],
  );
}

/** What a channel is called without a name of its own. */
export function getDefaultChannelName({ itemId, suffix }: Channel, items: StageItem[]) {
  const item = items.find(({ id }) => id === itemId);
  if (!item) return "";

  const label = item.label.trim() || equipment[item.kind].name;
  return suffix ? `${label} ${suffix}` : label;
}

export function getChannelName(channel: Channel, items: StageItem[]) {
  return channel.name?.trim() || getDefaultChannelName(channel, items);
}

export function addChannel(plot: StagePlot, id: string): StagePlot {
  if (plot.channels.length >= channelLimit) return plot;
  return { ...plot, channels: [...plot.channels, { id, name: "", connection: "", notes: "" }] };
}

export function editChannel(
  plot: StagePlot,
  id: string,
  field: ChannelText,
  text: string,
): StagePlot {
  return {
    ...plot,
    channels: plot.channels.map((channel) =>
      channel.id === id && channel[field] !== text ? { ...channel, [field]: text } : channel,
    ),
  };
}

export function removeChannel(plot: StagePlot, id: string): StagePlot {
  return { ...plot, channels: plot.channels.filter((channel) => channel.id !== id) };
}

/** Moves a channel to a new index, which is limited to the list. */
export function moveChannel(plot: StagePlot, id: string, index: number): StagePlot {
  const channel = plot.channels.find((channel) => channel.id === id);
  if (!channel) return plot;

  const others = plot.channels.filter((other) => other !== channel);
  const target = Math.min(others.length, Math.max(0, index));
  return { ...plot, channels: others.toSpliced(target, 0, channel) };
}

export function toggleChannelsInImage(plot: StagePlot): StagePlot {
  return { ...plot, channelsHidden: !plot.channelsHidden };
}
