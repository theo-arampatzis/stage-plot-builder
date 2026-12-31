import type { ComponentType } from "react";
import AccordionArt from "./equipment-art/AccordionArt";
import AcousticGuitarArt from "./equipment-art/AcousticGuitarArt";
import AcousticGuitaristArt from "./equipment-art/AcousticGuitaristArt";
import AngularGuitarArt from "./equipment-art/AngularGuitarArt";
import BanjoArt from "./equipment-art/BanjoArt";
import BassAmpArt from "./equipment-art/BassAmpArt";
import BassistArt from "./equipment-art/BassistArt";
import BendirArt from "./equipment-art/BendirArt";
import BongosArt from "./equipment-art/BongosArt";
import BouzoukiArt from "./equipment-art/BouzoukiArt";
import CabasaArt from "./equipment-art/CabasaArt";
import CajonArt from "./equipment-art/CajonArt";
import CastanetsArt from "./equipment-art/CastanetsArt";
import CelloArt from "./equipment-art/CelloArt";
import ChairArt from "./equipment-art/ChairArt";
import ClarinetArt from "./equipment-art/ClarinetArt";
import ClassicalGuitarArt from "./equipment-art/ClassicalGuitarArt";
import ColorBlockSynthArt from "./equipment-art/ColorBlockSynthArt";
import CongasArt from "./equipment-art/CongasArt";
import CowbellArt from "./equipment-art/CowbellArt";
import CustomArt from "./equipment-art/CustomArt";
import DarbukaArt from "./equipment-art/DarbukaArt";
import DesktopSynthArt from "./equipment-art/DesktopSynthArt";
import DiBoxArt from "./equipment-art/DiBoxArt";
import DigitalSynthArt from "./equipment-art/DigitalSynthArt";
import DoubleBassArt from "./equipment-art/DoubleBassArt";
import DoubleCutGuitarArt from "./equipment-art/DoubleCutGuitarArt";
import DrumKitArt from "./equipment-art/DrumKitArt";
import DrummerArt from "./equipment-art/DrummerArt";
import EightiesSynthArt from "./equipment-art/EightiesSynthArt";
import ElectricPianoArt from "./equipment-art/ElectricPianoArt";
import ElectronicDrumKitArt from "./equipment-art/ElectronicDrumKitArt";
import FiveStringBassArt from "./equipment-art/FiveStringBassArt";
import FluteArt from "./equipment-art/FluteArt";
import FrameDrumArt from "./equipment-art/FrameDrumArt";
import GlockenspielArt from "./equipment-art/GlockenspielArt";
import GongArt from "./equipment-art/GongArt";
import GrandPianoArt from "./equipment-art/GrandPianoArt";
import GreyPanelSynthArt from "./equipment-art/GreyPanelSynthArt";
import GuiroArt from "./equipment-art/GuiroArt";
import GuitarAmpArt from "./equipment-art/GuitarAmpArt";
import GuitaristArt from "./equipment-art/GuitaristArt";
import GuitarStackArt from "./equipment-art/GuitarStackArt";
import HandPadArt from "./equipment-art/HandPadArt";
import HarpArt from "./equipment-art/HarpArt";
import HollowBodyGuitarArt from "./equipment-art/HollowBodyGuitarArt";
import HornedBassArt from "./equipment-art/HornedBassArt";
import InEarPackArt from "./equipment-art/InEarPackArt";
import InstrumentMicArt from "./equipment-art/InstrumentMicArt";
import JazzKitArt from "./equipment-art/JazzKitArt";
import JStyleBassArt from "./equipment-art/JStyleBassArt";
import KeyboardArt from "./equipment-art/KeyboardArt";
import KeyboardistArt from "./equipment-art/KeyboardistArt";
import KeytarArt from "./equipment-art/KeytarArt";
import LaptopArt from "./equipment-art/LaptopArt";
import MainSpeakerArt from "./equipment-art/MainSpeakerArt";
import MaracasArt from "./equipment-art/MaracasArt";
import MarimbaArt from "./equipment-art/MarimbaArt";
import MetalKitArt from "./equipment-art/MetalKitArt";
import MicrophoneArt from "./equipment-art/MicrophoneArt";
import MixingDeskArt from "./equipment-art/MixingDeskArt";
import MmStyleBassArt from "./equipment-art/MmStyleBassArt";
import MonitorArt from "./equipment-art/MonitorArt";
import MusicianArt from "./equipment-art/MusicianArt";
import MusicStandArt from "./equipment-art/MusicStandArt";
import OrganArt from "./equipment-art/OrganArt";
import PatchSynthArt from "./equipment-art/PatchSynthArt";
import PedalboardArt from "./equipment-art/PedalboardArt";
import PowerStripArt from "./equipment-art/PowerStripArt";
import PStyleBassArt from "./equipment-art/PStyleBassArt";
import RainbowSynthArt from "./equipment-art/RainbowSynthArt";
import RedSynthArt from "./equipment-art/RedSynthArt";
import RototomsArt from "./equipment-art/RototomsArt";
import SamplingPadArt from "./equipment-art/SamplingPadArt";
import SaxophoneArt from "./equipment-art/SaxophoneArt";
import SemiHollowGuitarArt from "./equipment-art/SemiHollowGuitarArt";
import SingerArt from "./equipment-art/SingerArt";
import SingleCutGuitarArt from "./equipment-art/SingleCutGuitarArt";
import SliderSynthArt from "./equipment-art/SliderSynthArt";
import SStyleGuitarArt from "./equipment-art/SStyleGuitarArt";
import StageBoxArt from "./equipment-art/StageBoxArt";
import StraightMicArt from "./equipment-art/StraightMicArt";
import SubwooferArt from "./equipment-art/SubwooferArt";
import SynthesizerArt from "./equipment-art/SynthesizerArt";
import TablaArt from "./equipment-art/TablaArt";
import TableArt from "./equipment-art/TableArt";
import TambourineArt from "./equipment-art/TambourineArt";
import ThereminArt from "./equipment-art/ThereminArt";
import TimbalesArt from "./equipment-art/TimbalesArt";
import TimpaniArt from "./equipment-art/TimpaniArt";
import TriangleArt from "./equipment-art/TriangleArt";
import TromboneArt from "./equipment-art/TromboneArt";
import TrumpetArt from "./equipment-art/TrumpetArt";
import TStyleGuitarArt from "./equipment-art/TStyleGuitarArt";
import TubularBellsArt from "./equipment-art/TubularBellsArt";
import UduArt from "./equipment-art/UduArt";
import VGuitarArt from "./equipment-art/VGuitarArt";
import VibraphoneArt from "./equipment-art/VibraphoneArt";
import VintageSynthArt from "./equipment-art/VintageSynthArt";
import ViolinArt from "./equipment-art/ViolinArt";
import ViolinBassArt from "./equipment-art/ViolinBassArt";
import WingedBassArt from "./equipment-art/WingedBassArt";
import WirelessMicArt from "./equipment-art/WirelessMicArt";
import WoodBlockArt from "./equipment-art/WoodBlockArt";
import WoodenSynthArt from "./equipment-art/WoodenSynthArt";
import WorkstationArt from "./equipment-art/WorkstationArt";
import XylophoneArt from "./equipment-art/XylophoneArt";
import { characterIds, type CharacterId } from "./equipment-art/characters";
import { defaultItemSize, type ItemSize } from "./itemSize";

/** In the order of the equipment list: the instruments, then the sound gear. */
export const equipmentCategories = [
  { id: "drums", name: "Drums" },
  { id: "percussion", name: "Percussion" },
  { id: "guitars", name: "Guitars" },
  { id: "bass", name: "Bass" },
  { id: "keys", name: "Keys" },
  { id: "strings", name: "Strings" },
  { id: "winds", name: "Winds" },
  { id: "folk", name: "Folk" },
  { id: "amps", name: "Amps" },
  { id: "mics", name: "Mics" },
  { id: "audio", name: "Audio" },
  { id: "people", name: "People" },
  { id: "more", name: "More" },
] as const;

export type EquipmentCategory = (typeof equipmentCategories)[number]["id"];

type Box = { left: number; top: number; right: number; bottom: number };

export type EquipmentEntry = {
  name: string;
  category: EquipmentCategory;
  /** Extra words that find this item in the search. */
  keywords: string;
  Art: ComponentType<{ character?: CharacterId; size?: ItemSize }>;
  /** Who a person is until the user picks another character. */
  character?: CharacterId;
  /** Edges of the artwork in centimetres, measured from the item's position. */
  box: Box;
};

function getCustomBox({ width, depth }: ItemSize): Box {
  return { left: -width / 2, top: -depth / 2, right: width / 2, bottom: depth / 2 };
}

const catalogue = {
  "drum-kit": {
    name: "Drum kit",
    category: "drums",
    keywords: "drums drummer cymbals percussion",
    Art: DrumKitArt,
    box: { left: -88, top: -70, right: 80, bottom: 64 },
  },
  "jazz-kit": {
    name: "Jazz kit",
    category: "drums",
    keywords: "drums drummer cymbals bebop small acoustic percussion",
    Art: JazzKitArt,
    box: { left: -81, top: -68, right: 72, bottom: 58 },
  },
  "metal-kit": {
    name: "Metal kit",
    category: "drums",
    keywords: "drums drummer cymbals double bass kick rack heavy rock percussion",
    Art: MetalKitArt,
    box: { left: -118, top: -79, right: 117, bottom: 73 },
  },
  "electronic-drum-kit": {
    name: "Electronic drum kit",
    category: "drums",
    keywords: "drums drummer pads module percussion",
    Art: ElectronicDrumKitArt,
    box: { left: -70, top: -62, right: 63, bottom: 54 },
  },
  "sampling-pad": {
    name: "Sampling pad",
    category: "drums",
    keywords: "electronic drums drummer multi pad sampler samples trigger roland spd-sx percussion",
    Art: SamplingPadArt,
    box: { left: -28, top: -22, right: 28, bottom: 34 },
  },
  "hand-pad": {
    name: "Hand pad",
    category: "drums",
    keywords: "electronic percussion drums drummer sampler roland handsonic hpd",
    Art: HandPadArt,
    box: { left: -30, top: -26, right: 30, bottom: 34 },
  },
  cajon: {
    name: "Cajón",
    category: "percussion",
    keywords: "cajon box drum percussion",
    Art: CajonArt,
    box: { left: -17, top: -25, right: 20, bottom: 28 },
  },
  congas: {
    name: "Congas",
    category: "percussion",
    keywords: "conga drums percussion latin",
    Art: CongasArt,
    box: { left: -36, top: -26, right: 37, bottom: 28 },
  },
  bongos: {
    name: "Bongos",
    category: "percussion",
    keywords: "bongo hand drums percussion latin cuban",
    Art: BongosArt,
    box: { left: -30, top: -24, right: 30, bottom: 23 },
  },
  darbuka: {
    name: "Darbuka",
    category: "percussion",
    keywords: "doumbek dumbek toubeleki touberleki goblet hand drum percussion arabic turkish greek",
    Art: DarbukaArt,
    box: { left: -16, top: -26, right: 17, bottom: 33 },
  },
  bendir: {
    name: "Bendir",
    category: "percussion",
    keywords: "frame hand drum percussion daf arabic turkish greek",
    Art: BendirArt,
    box: { left: -25, top: -23, right: 27, bottom: 25 },
  },
  "frame-drum": {
    name: "Frame drum",
    category: "percussion",
    keywords: "hand drum percussion bodhran daf remo",
    Art: FrameDrumArt,
    box: { left: -25, top: -24, right: 26, bottom: 26 },
  },
  tabla: {
    name: "Tabla",
    category: "percussion",
    keywords: "hand drums percussion indian dayan bayan",
    Art: TablaArt,
    box: { left: -34, top: -28, right: 35, bottom: 28 },
  },
  udu: {
    name: "Udu",
    category: "percussion",
    keywords: "clay pot hand drum percussion african",
    Art: UduArt,
    box: { left: -16, top: -25, right: 18, bottom: 26 },
  },
  timbales: {
    name: "Timbales",
    category: "percussion",
    keywords: "drums percussion latin cuban salsa cowbell",
    Art: TimbalesArt,
    box: { left: -40, top: -29, right: 42, bottom: 36 },
  },
  rototoms: {
    name: "Rototoms",
    category: "percussion",
    keywords: "roto toms drums percussion",
    Art: RototomsArt,
    box: { left: -46, top: -18, right: 43, bottom: 35 },
  },
  timpani: {
    name: "Timpani",
    category: "percussion",
    keywords: "kettledrums drums percussion orchestra classical",
    Art: TimpaniArt,
    box: { left: -71, top: -56, right: 71, bottom: 54 },
  },
  marimba: {
    name: "Marimba",
    category: "percussion",
    keywords: "mallets bars percussion orchestra classical",
    Art: MarimbaArt,
    box: { left: -111, top: -53, right: 112, bottom: 83 },
  },
  vibraphone: {
    name: "Vibraphone",
    category: "percussion",
    keywords: "vibes mallets bars percussion jazz",
    Art: VibraphoneArt,
    box: { left: -74, top: -47, right: 75, bottom: 65 },
  },
  xylophone: {
    name: "Xylophone",
    category: "percussion",
    keywords: "mallets bars percussion orff",
    Art: XylophoneArt,
    box: { left: -38, top: -28, right: 38, bottom: 21 },
  },
  glockenspiel: {
    name: "Glockenspiel",
    category: "percussion",
    keywords: "bells mallets bars percussion metallophone",
    Art: GlockenspielArt,
    box: { left: -39, top: -29, right: 40, bottom: 25 },
  },
  "tubular-bells": {
    name: "Tubular bells",
    category: "percussion",
    keywords: "chimes percussion orchestra classical",
    Art: TubularBellsArt,
    box: { left: -41, top: -48, right: 40, bottom: 54 },
  },
  gong: {
    name: "Gong",
    category: "percussion",
    keywords: "tam-tam percussion orchestra",
    Art: GongArt,
    box: { left: -54, top: -49, right: 55, bottom: 53 },
  },
  tambourine: {
    name: "Tambourine",
    category: "percussion",
    keywords: "jingles percussion shaker",
    Art: TambourineArt,
    box: { left: -19, top: -19, right: 19, bottom: 21 },
  },
  maracas: {
    name: "Maracas",
    category: "percussion",
    keywords: "shakers percussion latin",
    Art: MaracasArt,
    box: { left: -19, top: -15, right: 20, bottom: 18 },
  },
  cabasa: {
    name: "Cabasa",
    category: "percussion",
    keywords: "afuche shaker percussion latin",
    Art: CabasaArt,
    box: { left: -19, top: -14, right: 20, bottom: 16 },
  },
  guiro: {
    name: "Guiro",
    category: "percussion",
    keywords: "güiro scraper percussion latin",
    Art: GuiroArt,
    box: { left: -23, top: -15, right: 23, bottom: 20 },
  },
  cowbell: {
    name: "Cowbell",
    category: "percussion",
    keywords: "bell percussion latin",
    Art: CowbellArt,
    box: { left: -16, top: -13, right: 18, bottom: 18 },
  },
  "wood-block": {
    name: "Wood block",
    category: "percussion",
    keywords: "woodblock percussion",
    Art: WoodBlockArt,
    box: { left: -16, top: -8, right: 18, bottom: 14 },
  },
  triangle: {
    name: "Triangle",
    category: "percussion",
    keywords: "percussion orchestra",
    Art: TriangleArt,
    box: { left: -16, top: -18, right: 15, bottom: 19 },
  },
  castanets: {
    name: "Castanets",
    category: "percussion",
    keywords: "percussion spanish flamenco",
    Art: CastanetsArt,
    box: { left: -16, top: -16, right: 16, bottom: 18 },
  },
  "electric-guitar": {
    name: "S-style guitar",
    category: "guitars",
    keywords: "electric stratocaster strat fender stand",
    Art: SStyleGuitarArt,
    box: { left: -22, top: -54, right: 22, bottom: 51 },
  },
  "t-style-guitar": {
    name: "T-style guitar",
    category: "guitars",
    keywords: "electric telecaster tele fender country twang stand",
    Art: TStyleGuitarArt,
    box: { left: -22, top: -54, right: 22, bottom: 54 },
  },
  "single-cut-guitar": {
    name: "Single-cut guitar",
    category: "guitars",
    keywords: "electric les paul lp gibson rock stand",
    Art: SingleCutGuitarArt,
    box: { left: -22, top: -52, right: 22, bottom: 54 },
  },
  "double-cut-guitar": {
    name: "Double-cut guitar",
    category: "guitars",
    keywords: "electric sg gibson rock horns stand",
    Art: DoubleCutGuitarArt,
    box: { left: -22, top: -52, right: 22, bottom: 56 },
  },
  "angular-guitar": {
    name: "Angular guitar",
    category: "guitars",
    keywords: "electric explorer gibson metal rock stand",
    Art: AngularGuitarArt,
    box: { left: -23, top: -55, right: 22, bottom: 60 },
  },
  "hollow-body-guitar": {
    name: "Hollow-body guitar",
    category: "guitars",
    keywords: "electric gretsch bigsby vibrato rockabilly jazz country stand",
    Art: HollowBodyGuitarArt,
    box: { left: -22, top: -53, right: 22, bottom: 55 },
  },
  "semi-hollow-guitar": {
    name: "Semi-hollow guitar",
    category: "guitars",
    keywords: "electric es-335 gibson jazz blues stand",
    Art: SemiHollowGuitarArt,
    box: { left: -22, top: -51, right: 23, bottom: 52 },
  },
  "v-guitar": {
    name: "V-shaped guitar",
    category: "guitars",
    keywords: "electric flying v metal rock stand",
    Art: VGuitarArt,
    box: { left: -22, top: -52, right: 23, bottom: 51 },
  },
  "bass-guitar": {
    name: "P-style bass",
    category: "bass",
    keywords: "guitars electric precision fender stand",
    Art: PStyleBassArt,
    box: { left: -22, top: -70, right: 22, bottom: 53 },
  },
  "j-style-bass": {
    name: "J-style bass",
    category: "bass",
    keywords: "guitars electric jazz fender stand",
    Art: JStyleBassArt,
    box: { left: -22, top: -70, right: 22, bottom: 54 },
  },
  "mm-style-bass": {
    name: "MM-style bass",
    category: "bass",
    keywords: "guitars electric stingray music man active stand",
    Art: MmStyleBassArt,
    box: { left: -22, top: -68, right: 22, bottom: 52 },
  },
  "winged-bass": {
    name: "Winged bass",
    category: "bass",
    keywords: "guitars electric thunderbird gibson rock stand",
    Art: WingedBassArt,
    box: { left: -22, top: -70, right: 22, bottom: 54 },
  },
  "horned-bass": {
    name: "Horned bass",
    category: "bass",
    keywords: "guitars electric rickenbacker rock stand",
    Art: HornedBassArt,
    box: { left: -22, top: -67, right: 22, bottom: 57 },
  },
  "violin-bass": {
    name: "Violin bass",
    category: "bass",
    keywords: "guitars electric hofner höfner beatle hollow stand",
    Art: ViolinBassArt,
    box: { left: -22, top: -62, right: 22, bottom: 54 },
  },
  "five-string-bass": {
    name: "5-string bass",
    category: "bass",
    keywords: "guitars electric five modern active stand",
    Art: FiveStringBassArt,
    box: { left: -22, top: -61, right: 22, bottom: 54 },
  },
  "acoustic-guitar": {
    name: "Acoustic guitar",
    category: "guitars",
    keywords: "stand",
    Art: AcousticGuitarArt,
    box: { left: -22, top: -51, right: 22, bottom: 54 },
  },
  "classical-guitar": {
    name: "Classical guitar",
    category: "guitars",
    keywords: "nylon spanish flamenco acoustic stand",
    Art: ClassicalGuitarArt,
    box: { left: -22, top: -50, right: 22, bottom: 54 },
  },
  pedalboard: {
    name: "Pedalboard",
    category: "guitars",
    keywords: "pedals effects fx stompbox wah",
    Art: PedalboardArt,
    box: { left: -33, top: -19, right: 38, bottom: 23 },
  },
  "guitar-amp": {
    name: "Guitar amp",
    category: "amps",
    keywords: "amplifier combo speaker",
    Art: GuitarAmpArt,
    box: { left: -34, top: -25, right: 37, bottom: 29 },
  },
  "guitar-stack": {
    name: "Guitar amp stack",
    category: "amps",
    keywords: "amplifier head cabinet half speaker",
    Art: GuitarStackArt,
    box: { left: -38, top: -39, right: 41, bottom: 43 },
  },
  "bass-amp": {
    name: "Bass amp",
    category: "amps",
    keywords: "amplifier head cabinet speaker",
    Art: BassAmpArt,
    box: { left: -32, top: -33, right: 35, bottom: 37 },
  },
  "stage-keyboard": {
    name: "Stage keyboard",
    category: "keys",
    keywords: "piano synth synthesizer keys",
    Art: KeyboardArt,
    box: { left: -66, top: -23, right: 69, bottom: 26 },
  },
  synthesizer: {
    name: "Synthesizer",
    category: "keys",
    keywords: "synth keyboard analog",
    Art: SynthesizerArt,
    box: { left: -43, top: -25, right: 46, bottom: 28 },
  },
  "slider-synth": {
    name: "Slider synth",
    category: "keys",
    keywords: "synthesizer keyboard analog mono duophonic arp odyssey korg",
    Art: SliderSynthArt,
    box: { left: -29, top: -26, right: 31, bottom: 26 },
  },
  "patch-synth": {
    name: "Patch synth",
    category: "keys",
    keywords: "synthesizer keyboard analog mono semi-modular cables korg ms-20 ms20",
    Art: PatchSynthArt,
    box: { left: -29, top: -21, right: 31, bottom: 21 },
  },
  "semi-modular-synth": {
    name: "Semi-modular synth",
    category: "keys",
    keywords: "synthesizer keyboard analog mono patch cables moog grandmother",
    Art: ColorBlockSynthArt,
    box: { left: -29, top: -22, right: 31, bottom: 22 },
  },
  "vintage-mono-synth": {
    name: "Vintage mono synth",
    category: "keys",
    keywords: "synthesizer keyboard analog bass lead moog minimoog model d",
    Art: VintageSynthArt,
    box: { left: -37, top: -26, right: 39, bottom: 26 },
  },
  "red-synth": {
    name: "Red synth",
    category: "keys",
    keywords: "synthesizer keyboard virtual analog lead clavia nord lead",
    Art: RedSynthArt,
    box: { left: -44, top: -18, right: 46, bottom: 18 },
  },
  "desktop-synth": {
    name: "Desktop synth",
    category: "keys",
    keywords: "synthesizer keyboard module sound poly table novation peak",
    Art: DesktopSynthArt,
    box: { left: -24, top: -12, right: 25, bottom: 15 },
  },
  "analog-poly-synth": {
    name: "Analog poly synth",
    category: "keys",
    keywords: "synthesizer keyboard polyphonic oberheim ob-x8 obx",
    Art: GreyPanelSynthArt,
    box: { left: -52, top: -25, right: 54, bottom: 25 },
  },
  "eighties-poly-synth": {
    name: "80s poly synth",
    category: "keys",
    keywords: "synthesizer keyboard analog polyphonic eighties roland juno 106 juno-106",
    Art: EightiesSynthArt,
    box: { left: -50, top: -20, right: 52, bottom: 20 },
  },
  "classic-poly-synth": {
    name: "Classic poly synth",
    category: "keys",
    keywords: "synthesizer keyboard analog polyphonic eighties roland jupiter 8 jupiter-8",
    Art: RainbowSynthArt,
    box: { left: -53, top: -28, right: 55, bottom: 28 },
  },
  "wooden-poly-synth": {
    name: "Wooden poly synth",
    category: "keys",
    keywords: "synthesizer keyboard analog polyphonic walnut sequential prophet 5 prophet-5",
    Art: WoodenSynthArt,
    box: { left: -49, top: -25, right: 51, bottom: 25 },
  },
  "digital-synth": {
    name: "Digital synth",
    category: "keys",
    keywords: "synthesizer keyboard fm eighties yamaha dx7",
    Art: DigitalSynthArt,
    box: { left: -51, top: -21, right: 53, bottom: 21 },
  },
  workstation: {
    name: "Workstation",
    category: "keys",
    keywords: "synth synthesizer keyboard 88 weighted piano sampler yamaha motif",
    Art: WorkstationArt,
    box: { left: -68, top: -26, right: 70, bottom: 26 },
  },
  "drawbar-organ": {
    name: "Drawbar organ",
    category: "keys",
    keywords: "keyboard hammond b3 xk leslie tonewheel gospel jazz",
    Art: OrganArt,
    box: { left: -60, top: -32, right: 61, bottom: 32 },
  },
  keytar: {
    name: "Keytar",
    category: "keys",
    keywords: "synth synthesizer keyboard strap korg rk-100s roland ax",
    Art: KeytarArt,
    box: { left: -44, top: -18, right: 44, bottom: 18 },
  },
  "electric-piano": {
    name: "Electric piano",
    category: "keys",
    keywords: "keyboard keys rhodes ep suitcase stage soul",
    Art: ElectricPianoArt,
    box: { left: -59, top: -37, right: 61, bottom: 37 },
  },
  theremin: {
    name: "Theremin",
    category: "keys",
    keywords: "electronic antenna moog etherwave",
    Art: ThereminArt,
    box: { left: -28, top: -45, right: 48, bottom: 44 },
  },
  "grand-piano": {
    name: "Grand piano",
    category: "keys",
    keywords: "acoustic keys",
    Art: GrandPianoArt,
    box: { left: -75, top: -79, right: 78, bottom: 83 },
  },
  violin: {
    name: "Violin",
    category: "strings",
    keywords: "fiddle bow viola",
    Art: ViolinArt,
    box: { left: -14, top: -45, right: 26, bottom: 38 },
  },
  cello: {
    name: "Cello",
    category: "strings",
    keywords: "violoncello bow",
    Art: CelloArt,
    box: { left: -22, top: -68, right: 37, bottom: 66 },
  },
  "double-bass": {
    name: "Double bass",
    category: "bass",
    keywords: "strings contrabass upright jazz",
    Art: DoubleBassArt,
    box: { left: -29, top: -85, right: 31, bottom: 81 },
  },
  harp: {
    name: "Harp",
    category: "strings",
    keywords: "concert classical",
    Art: HarpArt,
    box: { left: -47, top: -73, right: 47, bottom: 76 },
  },
  saxophone: {
    name: "Saxophone",
    category: "winds",
    keywords: "sax alto tenor brass horn",
    Art: SaxophoneArt,
    box: { left: -28, top: -37, right: 28, bottom: 43 },
  },
  trumpet: {
    name: "Trumpet",
    category: "winds",
    keywords: "brass horn valves",
    Art: TrumpetArt,
    box: { left: -36, top: -19, right: 34, bottom: 15 },
  },
  trombone: {
    name: "Trombone",
    category: "winds",
    keywords: "brass horn slide",
    Art: TromboneArt,
    box: { left: -56, top: -21, right: 60, bottom: 13 },
  },
  flute: {
    name: "Flute",
    category: "winds",
    keywords: "woodwind silver case",
    Art: FluteArt,
    box: { left: -42, top: -11, right: 43, bottom: 14 },
  },
  clarinet: {
    name: "Clarinet",
    category: "winds",
    keywords: "woodwind reed",
    Art: ClarinetArt,
    box: { left: -15, top: -45, right: 15, bottom: 44 },
  },
  bouzouki: {
    name: "Bouzouki",
    category: "folk",
    keywords: "greek strings stand",
    Art: BouzoukiArt,
    box: { left: -22, top: -58, right: 22, bottom: 54 },
  },
  accordion: {
    name: "Accordion",
    category: "folk",
    keywords: "bellows squeezebox keys",
    Art: AccordionArt,
    box: { left: -29, top: -22, right: 30, bottom: 26 },
  },
  banjo: {
    name: "Banjo",
    category: "folk",
    keywords: "bluegrass country strings stand",
    Art: BanjoArt,
    box: { left: -22, top: -53, right: 22, bottom: 54 },
  },
  "vocal-mic": {
    name: "Vocal mic",
    category: "mics",
    keywords: "microphone singer boom stand",
    Art: MicrophoneArt,
    box: { left: -20, top: -49, right: 33, bottom: 46 },
  },
  "straight-mic": {
    name: "Straight-stand mic",
    category: "mics",
    keywords: "microphone vocal singer round base",
    Art: StraightMicArt,
    box: { left: -16, top: -45, right: 24, bottom: 45 },
  },
  "wireless-mic": {
    name: "Wireless mic",
    category: "mics",
    keywords: "microphone handheld radio cordless vocal singer",
    Art: WirelessMicArt,
    box: { left: -19, top: -23, right: 22, bottom: 23 },
  },
  "instrument-mic": {
    name: "Instrument mic",
    category: "mics",
    keywords: "microphone short stand amp drum",
    Art: InstrumentMicArt,
    box: { left: -19, top: -30, right: 17, bottom: 28 },
  },
  "main-speaker": {
    name: "Main speaker",
    category: "audio",
    keywords: "pa loudspeaker foh front tripod",
    Art: MainSpeakerArt,
    box: { left: -37, top: -39, right: 37, bottom: 39 },
  },
  subwoofer: {
    name: "Subwoofer",
    category: "audio",
    keywords: "sub bass speaker pa",
    Art: SubwooferArt,
    box: { left: -31, top: -32, right: 35, bottom: 36 },
  },
  "floor-monitor": {
    name: "Floor monitor",
    category: "audio",
    keywords: "wedge speaker foldback",
    Art: MonitorArt,
    box: { left: -32, top: -21, right: 34, bottom: 25 },
  },
  "in-ear-pack": {
    name: "In-ear pack",
    category: "audio",
    keywords: "iem monitor earphones headphones wireless beltpack receiver",
    Art: InEarPackArt,
    box: { left: -20, top: -28, right: 27, bottom: 23 },
  },
  "mixing-desk": {
    name: "Mixing desk",
    category: "audio",
    keywords: "mixer console sound faders",
    Art: MixingDeskArt,
    box: { left: -45, top: -29, right: 48, bottom: 32 },
  },
  "stage-box": {
    name: "Stage box",
    category: "audio",
    keywords: "snake multicore xlr inputs cables",
    Art: StageBoxArt,
    box: { left: -24, top: -17, right: 38, bottom: 20 },
  },
  "di-box": {
    name: "DI box",
    category: "audio",
    keywords: "direct input injection line",
    Art: DiBoxArt,
    box: { left: -15, top: -23, right: 17, bottom: 15 },
  },
  "power-strip": {
    name: "Power strip",
    category: "audio",
    keywords: "electricity socket outlet extension mains",
    Art: PowerStripArt,
    box: { left: -40, top: -13, right: 28, bottom: 9 },
  },
  laptop: {
    name: "Laptop",
    category: "audio",
    keywords: "computer playback tracks dj",
    Art: LaptopArt,
    box: { left: -26, top: -22, right: 28, bottom: 25 },
  },
  musician: {
    name: "Musician",
    category: "people",
    keywords: "player person standing",
    Art: MusicianArt,
    character: "zola",
    box: { left: -33, top: -16, right: 33, bottom: 38 },
  },
  singer: {
    name: "Singer",
    category: "people",
    keywords: "vocalist vocals musician person",
    Art: SingerArt,
    character: "ruby",
    box: { left: -34, top: -15, right: 55, bottom: 38 },
  },
  guitarist: {
    name: "Guitarist",
    category: "people",
    keywords: "guitar player musician person",
    Art: GuitaristArt,
    character: "mei",
    box: { left: -33, top: -16, right: 54, bottom: 38 },
  },
  "acoustic-guitarist": {
    name: "Acoustic guitarist",
    category: "people",
    keywords: "guitar player musician person",
    Art: AcousticGuitaristArt,
    character: "finn",
    box: { left: -33, top: -16, right: 58, bottom: 38 },
  },
  bassist: {
    name: "Bassist",
    category: "people",
    keywords: "bass guitar player musician person",
    Art: BassistArt,
    character: "malik",
    box: { left: -33, top: -16, right: 68, bottom: 38 },
  },
  keyboardist: {
    name: "Keyboard player",
    category: "people",
    keywords: "keyboardist pianist keys musician person",
    Art: KeyboardistArt,
    character: "kenji",
    box: { left: -34, top: -20, right: 34, bottom: 41 },
  },
  drummer: {
    name: "Drummer",
    category: "people",
    keywords: "drums player sticks musician person",
    Art: DrummerArt,
    character: "zola",
    box: { left: -35, top: -16, right: 35, bottom: 52 },
  },
  "music-stand": {
    name: "Music stand",
    category: "more",
    keywords: "sheet notes score lyrics",
    Art: MusicStandArt,
    box: { left: -27, top: -20, right: 28, bottom: 32 },
  },
  table: {
    name: "Table",
    category: "more",
    keywords: "desk furniture merch",
    Art: TableArt,
    box: { left: -61, top: -36, right: 64, bottom: 45 },
  },
  chair: {
    name: "Chair",
    category: "more",
    keywords: "seat furniture stool",
    Art: ChairArt,
    box: { left: -23, top: -25, right: 24, bottom: 26 },
  },
  custom: {
    name: "Custom item",
    category: "more",
    keywords: "riser platform prop box note other scenery size",
    Art: CustomArt,
    box: getCustomBox(defaultItemSize),
  },
} satisfies Record<string, EquipmentEntry>;

export type EquipmentKind = keyof typeof catalogue;

export const equipment: Record<EquipmentKind, EquipmentEntry> = catalogue;

const categoryOrder = equipmentCategories.map(({ id }) => id);
export const equipmentKinds = (Object.keys(catalogue) as EquipmentKind[]).sort(
  (a, b) => categoryOrder.indexOf(equipment[a].category) - categoryOrder.indexOf(equipment[b].category),
);

export function isPerson(kind: EquipmentKind) {
  return equipment[kind].category === "people";
}

export const peopleKinds = equipmentKinds.filter(isPerson);

/** Positions are in centimetres from the stage's top-left corner. */
export type StageItem = {
  id: string;
  kind: EquipmentKind;
  x: number;
  y: number;
  label: string;
  /** Degrees clockwise. */
  rotation?: number;
  labelHidden?: boolean;
  /** Missing for people from before there were characters, who keep the look they had. */
  character?: CharacterId;
  /** Only custom items have a size of their own. */
  size?: ItemSize;
};

/** Edges of an item's artwork before turning, measured from its position. */
export function getArtBox({ kind, size }: Pick<StageItem, "kind" | "size">) {
  return kind === "custom" && size ? getCustomBox(size) : equipment[kind].box;
}

/** The character that is on the stage the least, so a band gets different people. */
export function getNextCharacter(items: StageItem[]) {
  const count = (id: CharacterId) => items.filter(({ character }) => character === id).length;
  return characterIds.reduce((best, id) => (count(id) < count(best) ? id : best));
}

/** People have a panel of their own, so they are only here when a search finds them. */
export function findEquipment(search: string, category: EquipmentCategory | null) {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);

  return equipmentKinds.filter((kind) => {
    const entry = equipment[kind];
    const text = `${entry.name} ${entry.category} ${entry.keywords}`.toLowerCase();
    return (
      (words.length > 0 || !isPerson(kind)) &&
      (category === null || entry.category === category) &&
      words.every((word) => text.includes(word))
    );
  });
}

/** What a screen reader calls an item, such as "Lead vocal, Vocal mic". */
export function getItemName({ kind, label }: StageItem) {
  const { name } = equipment[kind];
  return label.trim() === "" || label === name ? name : `${label}, ${name}`;
}
