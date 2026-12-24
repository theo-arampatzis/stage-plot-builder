import { stageSizeLimits, type StageSize } from "./stagePlot";

type StageSizeControlsProps = {
  stage: StageSize;
  onResize: (stage: StageSize) => void;
};

const sides = [
  { side: "width", name: "width" },
  { side: "height", name: "depth" },
] as const;

function getSizes({ min, max }: { min: number; max: number }) {
  const count = (max - min) / stageSizeLimits.step + 1;
  return Array.from({ length: count }, (_, i) => min + i * stageSizeLimits.step);
}

export default function StageSizeControls({ stage, onResize }: StageSizeControlsProps) {
  return (
    <div className="stage-size">
      {sides.map(({ side, name }) => (
        <label key={side}>
          <span>
            <span className="wide-bar-only">Stage </span>
            {name}
          </span>
          <select
            value={stage[side]}
            onChange={(event) => onResize({ ...stage, [side]: Number(event.currentTarget.value) })}
          >
            {getSizes(stageSizeLimits[side]).map((size) => (
              <option key={size} value={size}>
                {size / 100} m
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}
