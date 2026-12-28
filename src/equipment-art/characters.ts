import type { Shirt, Skin } from "./PersonParts";

/** Hair from light to dark, and the thin lines on it. */
export type HairColors = { shades: [light: string, mid: string, dark: string]; strands: string };

export type Look = {
  skin: Skin;
  shirt: Shirt;
  hair: HairColors;
  /** Narrower shoulders, and thinner arms and legs. */
  isSlim?: boolean;
  /** Leaves the shoulders bare. */
  isSleeveless?: boolean;
};

/** Everyone in the People category can be any of these. `CharacterHead` draws their hair. */
export const characters = {
  ruby: {
    name: "Long hair, red shirt",
    isSlim: true,
    skin: { light: "#f0c3a0", face: "#eab995", mid: "#dfa680", dark: "#c98a64", line: "#a5694a" },
    shirt: { light: "#d9607a", mid: "#b2364f", dark: "#741c31", sleeve: "#c04660", seam: "#5f1526" },
    hair: { shades: ["#c98a45", "#96592a", "#5e3416"], strands: "#e6b070" },
  },
  zola: {
    name: "Braids and headband, purple shirt",
    isSlim: true,
    skin: { light: "#8f5a3c", face: "#855235", mid: "#77472d", dark: "#5a331f", line: "#3e2114" },
    shirt: { light: "#a98be0", mid: "#7a57bd", dark: "#4a3180", sleeve: "#8a68cb", seam: "#3b2669" },
    hair: { shades: ["#4a3833", "#2a1c19", "#130c0a"], strands: "#7d6258" },
  },
  mei: {
    name: "Ponytail, teal top",
    isSlim: true,
    isSleeveless: true,
    skin: { light: "#f1cfaf", face: "#eac3a0", mid: "#deb08b", dark: "#c4926c", line: "#9c6c4b" },
    shirt: { light: "#4fc3b5", mid: "#25958a", dark: "#125b55", sleeve: "#33a89b", seam: "#0d4a45" },
    hair: { shades: ["#48464f", "#232229", "#0e0d12"], strands: "#85838f" },
  },
  finn: {
    name: "Beard, blue shirt",
    skin: { light: "#f3c9ab", face: "#edbd9c", mid: "#e0a985", dark: "#c98c69", line: "#a5694a" },
    shirt: { light: "#6d9bd1", mid: "#3f6ea8", dark: "#234a7a", sleeve: "#4c7db8", seam: "#1c3c64" },
    hair: { shades: ["#c9713a", "#97471d", "#5f280d"], strands: "#e39a62" },
  },
  malik: {
    name: "Curls, yellow shirt",
    skin: { light: "#9a6444", face: "#90593a", mid: "#824e32", dark: "#653a23", line: "#472716" },
    shirt: { light: "#f0c65c", mid: "#d39d2c", dark: "#8d6312", sleeve: "#dcaa3c", seam: "#7a540c" },
    hair: { shades: ["#4d3b33", "#2a1d18", "#140d0a"], strands: "#6d564b" },
  },
  kenji: {
    name: "Short sides, green shirt",
    skin: { light: "#ebc39d", face: "#e2b68e", mid: "#d5a47a", dark: "#b9855c", line: "#91623f" },
    shirt: { light: "#7fae6a", mid: "#4f8140", dark: "#2f5427", sleeve: "#5f934e", seam: "#26461f" },
    hair: { shades: ["#45444d", "#212027", "#0d0c11"], strands: "#7c7a87" },
  },
} satisfies Record<string, Look & { name: string }>;

export type CharacterId = keyof typeof characters;
export const characterIds = Object.keys(characters) as CharacterId[];

export function isCharacterId(value: unknown): value is CharacterId {
  return characterIds.some((id) => id === value);
}
