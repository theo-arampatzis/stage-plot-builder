import { equipment, type StageItem } from "./equipment";
import type { GetHandleProps } from "./useTransformHandles";

type SelectionHandlesProps = {
  item: StageItem;
  /** Stage centimetres per screen pixel, so the handles keep their size on every screen. */
  pixel: number;
  getHandleProps: GetHandleProps;
};

/** Handles for turning and resizing the selected item. The bar above the stage offers the same. */
export default function SelectionHandles({ item, pixel, getHandleProps }: SelectionHandlesProps) {
  const { kind, x, y, rotation = 0, scale = 1 } = item;
  const { box } = equipment[kind];
  const gap = 5 * pixel;
  const left = box.left * scale - gap;
  const top = box.top * scale - gap;
  const right = box.right * scale + gap;
  const bottom = box.bottom * scale + gap;
  const middle = (left + right) / 2;
  const handles = [
    { mode: "rotate", x: middle, y: top - 20 * pixel },
    { mode: "resize", x: right, y: bottom },
  ] as const;

  return (
    <g
      className="selection-handles"
      aria-hidden="true"
      transform={`translate(${x} ${y}) rotate(${rotation})`}
      stroke="#2563eb"
      strokeWidth={1.5 * pixel}
    >
      <rect
        x={left}
        y={top}
        width={right - left}
        height={bottom - top}
        rx={5 * pixel}
        fill="none"
        pointerEvents="none"
      />
      <line x1={middle} x2={middle} y1={top} y2={top - 20 * pixel} />
      {handles.map(({ mode, x, y }) => (
        <g
          key={mode}
          className={`${mode}-handle`}
          transform={`translate(${x} ${y})`}
          {...getHandleProps(item, mode)}
        >
          <circle r={13 * pixel} fill="transparent" stroke="none" />
          {mode === "rotate" ? (
            <circle r={6 * pixel} fill="#ffffff" />
          ) : (
            <rect
              x={-5.5 * pixel}
              y={-5.5 * pixel}
              width={11 * pixel}
              height={11 * pixel}
              rx={2.5 * pixel}
              fill="#ffffff"
            />
          )}
        </g>
      ))}
    </g>
  );
}
