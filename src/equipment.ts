import type { ComponentType } from "react";
import DrumKitArt from "./equipment-art/DrumKitArt";
import GuitarAmpArt from "./equipment-art/GuitarAmpArt";
import GuitaristArt from "./equipment-art/GuitaristArt";
import MicrophoneArt from "./equipment-art/MicrophoneArt";
import MonitorArt from "./equipment-art/MonitorArt";

export const equipmentCategories = [
  { id: "drums", name: "Drums" },
  { id: "guitars", name: "Guitars" },
  { id: "amps", name: "Amps" },
  { id: "keys", name: "Keys" },
  { id: "mics", name: "Mics" },
  { id: "audio", name: "Audio" },
  { id: "people", name: "People" },
] as const;

export type EquipmentCategory = (typeof equipmentCategories)[number]["id"];

export type EquipmentEntry = {
  name: string;
  category: EquipmentCategory;
  /** Extra words that find this item in the search. */
  keywords: string;
  Art: ComponentType;
  /** Edges of the artwork in centimetres, measured from the item's position. */
  box: { left: number; top: number; right: number; bottom: number };
};

const catalogue = {
  "drum-kit": {
    name: "Drum kit",
    category: "drums",
    keywords: "drums drummer cymbals percussion",
    Art: DrumKitArt,
    box: { left: -88, top: -70, right: 80, bottom: 56 },
  },
  "guitar-amp": {
    name: "Guitar amp",
    category: "amps",
    keywords: "amplifier combo bass speaker",
    Art: GuitarAmpArt,
    box: { left: -34, top: -25, right: 37, bottom: 29 },
  },
  "vocal-mic": {
    name: "Vocal mic",
    category: "mics",
    keywords: "microphone singer boom stand",
    Art: MicrophoneArt,
    box: { left: -20, top: -49, right: 33, bottom: 46 },
  },
  "floor-monitor": {
    name: "Floor monitor",
    category: "audio",
    keywords: "wedge speaker foldback",
    Art: MonitorArt,
    box: { left: -30, top: -11, right: 30, bottom: 11 },
  },
  guitarist: {
    name: "Guitarist",
    category: "people",
    keywords: "guitar player musician person",
    Art: GuitaristArt,
    box: { left: -33, top: -16, right: 54, bottom: 38 },
  },
} satisfies Record<string, EquipmentEntry>;

export type EquipmentKind = keyof typeof catalogue;

export const equipment: Record<EquipmentKind, EquipmentEntry> = catalogue;
export const equipmentKinds = Object.keys(catalogue) as EquipmentKind[];

/** Positions are in centimetres from the stage's top-left corner. */
export type StageItem = {
  id: string;
  kind: EquipmentKind;
  x: number;
  y: number;
  label: string;
};

export function findEquipment(search: string, category: EquipmentCategory | null) {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);

  return equipmentKinds.filter((kind) => {
    const entry = equipment[kind];
    const text = `${entry.name} ${entry.category} ${entry.keywords}`.toLowerCase();
    return (
      (category === null || entry.category === category) &&
      words.every((word) => text.includes(word))
    );
  });
}

export const initialStageItems: StageItem[] = [
  { id: "drum-kit", kind: "drum-kit", x: 400, y: 90, label: "Drum kit" },
  { id: "guitar-amp", kind: "guitar-amp", x: 170, y: 80, label: "Guitar amp" },
  { id: "bass-amp", kind: "guitar-amp", x: 640, y: 80, label: "Bass amp" },
  { id: "guitarist", kind: "guitarist", x: 170, y: 220, label: "Guitarist" },
  { id: "backing-vocal", kind: "vocal-mic", x: 170, y: 345, label: "Backing vocal" },
  { id: "lead-vocal", kind: "vocal-mic", x: 400, y: 325, label: "Lead vocal" },
  { id: "backing-monitor", kind: "floor-monitor", x: 170, y: 450, label: "Backing monitor" },
  { id: "vocal-monitor", kind: "floor-monitor", x: 400, y: 450, label: "Vocal monitor" },
  { id: "bass-monitor", kind: "floor-monitor", x: 640, y: 450, label: "Bass monitor" },
];
