import { useId } from "react";
import { defaultItemSize, type ItemSize } from "../itemSize";

/** A plain platform in the size that the user types, for risers, props and anything else. */
export default function CustomArt({ size = defaultItemSize }: { size?: ItemSize }) {
  const id = useId();
  const { width, depth } = size;
  const x = -width / 2;
  const y = -depth / 2;
  // The details get smaller on a small item.
  const inset = Math.min(5, width / 8, depth / 8);
  const corner = Math.min(16, width / 5, depth / 5);
  const bolt = inset * 2;

  return (
    <g>
      <defs>
        <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d5dce6" />
          <stop offset="1" stopColor="#e9edf3" />
        </linearGradient>
      </defs>

      <rect x={x + 3} y={y + 3} width={width} height={depth} rx={inset / 2} fill="#0b1220" opacity={0.22} />
      <rect x={x} y={y} width={width} height={depth} rx={inset / 2} fill="#8793a5" stroke="#4b5768" strokeWidth={0.7} />
      <rect
        x={x + inset}
        y={y + inset}
        width={width - inset * 2}
        height={depth - inset * 2}
        fill={`url(#${id}top)`}
        stroke="#5b6779"
        strokeWidth={0.5}
      />
      {[-1, 1].flatMap((side) =>
        [-1, 1].map((end) => (
          <g key={`${side}${end}`} transform={`translate(${(side * width) / 2} ${(end * depth) / 2}) scale(${-side} ${-end})`}>
            <path
              d={`M0 ${inset / 2}Q0 0 ${inset / 2} 0H${corner}L${corner - inset} ${inset}H${inset}V${corner - inset}L0 ${corner}Z`}
              fill="#3f4a5a"
            />
            <circle cx={bolt} cy={bolt} r={inset * 0.32} fill="#7d899a" />
          </g>
        )),
      )}
    </g>
  );
}
