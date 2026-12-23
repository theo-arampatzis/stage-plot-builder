import AmpSymbol from "./AmpSymbol";
import DrumKitSymbol from "./DrumKitSymbol";
import MicSymbol from "./MicSymbol";
import MonitorSymbol from "./MonitorSymbol";

export const equipmentKinds = ["mic", "monitor", "amp", "drums"] as const;

export type EquipmentKind = (typeof equipmentKinds)[number];

export type StageItem = {
  id: string;
  kind: EquipmentKind;
  x: number;
  y: number;
  label: string;
};

export const stageSymbols = {
  mic: MicSymbol,
  monitor: MonitorSymbol,
  amp: AmpSymbol,
  drums: DrumKitSymbol,
} satisfies Record<EquipmentKind, typeof MicSymbol>;

export const equipmentDefaults = {
  mic: { name: "Microphone", x: 300, y: 210 },
  monitor: { name: "Monitor", x: 450, y: 200 },
  amp: { name: "Amplifier", x: 150, y: 185 },
  drums: { name: "Drum kit", x: 300, y: 150 },
} satisfies Record<EquipmentKind, { name: string; x: number; y: number }>;

// Distances from an item's position to the edges of its icon and label.
export const equipmentLayout = {
  mic: { halfWidth: 5, top: 14, labelY: 30 },
  monitor: { halfWidth: 23, top: 8, labelY: 24 },
  amp: { halfWidth: 20, top: 12, labelY: 28 },
  drums: { halfWidth: 31, top: 20, labelY: 36 },
} satisfies Record<EquipmentKind, { halfWidth: number; top: number; labelY: number }>;

export const initialStageItems: StageItem[] = [
  { id: "lead-vocal", kind: "mic", x: 300, y: 260, label: "Lead vocal" },
  { id: "backing-vocal", kind: "mic", x: 150, y: 240, label: "Backing vocal" },
  {
    id: "vocal-monitor",
    kind: "monitor",
    x: 300,
    y: 310,
    label: "Vocal monitor",
  },
  {
    id: "backing-monitor",
    kind: "monitor",
    x: 150,
    y: 300,
    label: "Backing monitor",
  },
  { id: "guitar-amp", kind: "amp", x: 150, y: 130, label: "Guitar amp" },
  { id: "drum-kit", kind: "drums", x: 300, y: 85, label: "Drum kit" },
  { id: "bass-amp", kind: "amp", x: 450, y: 130, label: "Bass amp" },
  {
    id: "bass-monitor",
    kind: "monitor",
    x: 450,
    y: 300,
    label: "Bass monitor",
  },
];
