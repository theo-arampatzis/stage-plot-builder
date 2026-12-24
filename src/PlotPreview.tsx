import { equipment } from "./equipment";
import type { StagePlot } from "./stagePlot";

/** A small picture of the stage, without its labels. */
export default function PlotPreview({ plot: { stage, items } }: { plot: StagePlot }) {
  return (
    <svg className="plot-preview" viewBox={`0 0 ${stage.width} ${stage.height}`} aria-hidden="true">
      <rect width={stage.width} height={stage.height} fill="#f8fafc" />
      {items.map(({ id, kind, x, y, rotation = 0, scale = 1 }) => {
        const { Art } = equipment[kind];
        return (
          <g key={id} transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
            <Art />
          </g>
        );
      })}
    </svg>
  );
}
