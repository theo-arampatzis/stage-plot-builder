import { equipment, type EquipmentKind } from "./equipment";
import type { CharacterId } from "./equipment-art/characters";

const padding = 4;

/** The head and shoulders of a person. */
const portrait = { left: -17, top: -16, right: 17, bottom: 18 };

type ThumbnailProps = { kind: EquipmentKind; character?: CharacterId; isPortrait?: boolean };

/** A small picture of a piece of equipment. */
export default function Thumbnail({ kind, character, isPortrait = false }: ThumbnailProps) {
  const { Art, box } = equipment[kind];
  const { left, top, right, bottom } = isPortrait ? portrait : box;
  const space = isPortrait ? 0 : padding;
  const viewBox = [
    left - space,
    top - space,
    right - left + space * 2,
    bottom - top + space * 2,
  ].join(" ");

  return (
    <svg viewBox={viewBox} aria-hidden="true">
      <Art character={character} />
    </svg>
  );
}
