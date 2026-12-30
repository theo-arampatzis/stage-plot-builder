import { createChannels } from "./channels";
import { equipment, type EquipmentKind, type StageItem } from "./equipment";
import type { StagePlot } from "./stagePlot";

export type Template = { id: string; description: string; plot: StagePlot };

type Placement = [
  kind: EquipmentKind,
  x: number,
  y: number,
  options?: Pick<StageItem, "rotation" | "labelHidden" | "character"> & { label?: string },
];

function createTemplate(
  id: string,
  name: string,
  description: string,
  width: number,
  height: number,
  placements: Placement[],
): Template {
  const items = placements.map(([kind, x, y, options], index) => ({
    id: `${id}-${index}`,
    kind,
    x,
    y,
    label: equipment[kind].name,
    ...(equipment[kind].character && { character: equipment[kind].character }),
    ...options,
  }));
  return {
    id,
    description,
    plot: { name, stage: { width, height }, items, channels: createChannels(items) },
  };
}

// Players sit or stand at an instrument that already has a label.
const player = { labelHidden: true };

export const templates = [
  createTemplate("rock", "Classic rock band", "Drums, bass, two guitars and three vocals", 800, 500, [
    ["drum-kit", 400, 90, { label: "Drums" }],
    ["drummer", 400, 38, player],
    ["guitar-stack", 180, 75, { label: "Lead guitar amp" }],
    ["bass-amp", 550, 75],
    ["guitar-amp", 695, 75, { label: "Rhythm guitar amp" }],
    ["guitarist", 180, 235, { label: "Lead guitar" }],
    ["bassist", 535, 215, { label: "Bass" }],
    ["guitarist", 690, 235, { label: "Rhythm guitar", character: "finn" }],
    ["singer", 400, 290, { label: "Lead vocal" }],
    ["straight-mic", 180, 347, { label: "Backing vocal 1" }],
    ["straight-mic", 690, 347, { label: "Backing vocal 2" }],
    ["floor-monitor", 180, 447, { label: "Monitor 1" }],
    ["floor-monitor", 400, 447, { label: "Monitor 2" }],
    ["floor-monitor", 690, 447, { label: "Monitor 3" }],
  ]),
  createTemplate("jazz", "Jazz trio", "Grand piano, double bass and drums", 600, 400, [
    ["grand-piano", 125, 190, { label: "Piano" }],
    ["keyboardist", 125, 94, { ...player, character: "zola" }],
    ["double-bass", 300, 170],
    ["jazz-kit", 480, 170, { label: "Drums" }],
    ["drummer", 480, 118, { ...player, character: "finn" }],
    ["floor-monitor", 125, 350, { label: "Monitor 1" }],
    ["floor-monitor", 300, 350, { label: "Monitor 2" }],
    ["floor-monitor", 480, 350, { label: "Monitor 3" }],
  ]),
  createTemplate("electronic", "Electronic duo", "Synthesizers, laptop and electronic drums", 600, 400, [
    ["synthesizer", 130, 150, { label: "Synth 1" }],
    ["keyboardist", 130, 108, player],
    ["synthesizer", 240, 150, { label: "Synth 2" }],
    ["laptop", 325, 150],
    ["electronic-drum-kit", 460, 150, { label: "Electronic drums" }],
    ["drummer", 460, 98, { ...player, character: "ruby" }],
    ["di-box", 185, 250, { label: "DI 1" }],
    ["di-box", 325, 250, { label: "DI 2" }],
    ["subwoofer", 45, 330, { label: "Sub left" }],
    ["floor-monitor", 185, 345, { label: "Monitor 1" }],
    ["floor-monitor", 420, 345, { label: "Monitor 2" }],
    ["subwoofer", 555, 330, { label: "Sub right" }],
  ]),
  createTemplate("acoustic", "Acoustic duo", "Voice, acoustic guitar and cajón", 500, 350, [
    ["singer", 185, 150, { label: "Vocal", character: "malik" }],
    ["cajon", 80, 150],
    ["acoustic-guitarist", 315, 150, { label: "Acoustic guitar", character: "mei" }],
    ["vocal-mic", 430, 150, { label: "Second vocal" }],
    ["floor-monitor", 185, 300, { label: "Monitor 1" }],
    ["floor-monitor", 315, 300, { label: "Monitor 2" }],
  ]),
  createTemplate("folk", "Folk group", "Bouzouki, violin, accordion, guitar and voice", 700, 450, [
    ["bouzouki", 90, 200],
    ["violin", 215, 130],
    ["accordion", 475, 130],
    ["acoustic-guitarist", 600, 200, { label: "Acoustic guitar" }],
    ["singer", 345, 220, { label: "Lead vocal", character: "zola" }],
    ["floor-monitor", 90, 395, { label: "Monitor 1" }],
    ["floor-monitor", 350, 395, { label: "Monitor 2" }],
    ["floor-monitor", 600, 395, { label: "Monitor 3" }],
  ]),
  createTemplate("funk", "Funk and soul band", "Rhythm section, keys, three horns and vocals", 1000, 600, [
    ["drum-kit", 500, 95, { label: "Drums" }],
    ["drummer", 500, 43, { ...player, character: "malik" }],
    ["guitar-amp", 330, 80],
    ["bass-amp", 670, 80],
    ["stage-keyboard", 110, 230, { label: "Keys", rotation: 270 }],
    ["keyboardist", 68, 230, { ...player, rotation: 270, character: "mei" }],
    ["guitarist", 320, 250, { label: "Guitar", character: "kenji" }],
    ["bassist", 650, 250, { label: "Bass", character: "zola" }],
    ["saxophone", 800, 220],
    ["trumpet", 910, 210],
    ["trombone", 865, 340],
    ["singer", 490, 370, { label: "Lead vocal" }],
    ["straight-mic", 185, 410, { label: "Backing vocal 1" }],
    ["straight-mic", 355, 410, { label: "Backing vocal 2" }],
    ["floor-monitor", 110, 535, { label: "Monitor 1" }],
    ["floor-monitor", 275, 535, { label: "Monitor 2" }],
    ["floor-monitor", 500, 535, { label: "Monitor 3" }],
    ["floor-monitor", 855, 535, { label: "Monitor 4" }],
  ]),
];
