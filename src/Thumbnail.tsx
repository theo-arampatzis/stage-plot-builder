import { equipment, type EquipmentKind } from "./equipment";

const padding = 4;

/** A small picture of a piece of equipment. */
export default function Thumbnail({ kind }: { kind: EquipmentKind }) {
  const { Art, box } = equipment[kind];
  const viewBox = [
    box.left - padding,
    box.top - padding,
    box.right - box.left + padding * 2,
    box.bottom - box.top + padding * 2,
  ].join(" ");

  return (
    <svg viewBox={viewBox} aria-hidden="true">
      <Art />
    </svg>
  );
}
