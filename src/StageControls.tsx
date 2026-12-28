import Icon from "./Icon";
import { stageSizeLimits, type AudienceSide, type StagePlot, type StageSize } from "./stagePlot";

type StageControlsProps = {
  plot: StagePlot;
  onResize: (stage: StageSize) => void;
  onToggleAudience: (side: AudienceSide) => void;
};

const sides = [
  { side: "width", name: "width" },
  { side: "height", name: "depth" },
] as const;

const audienceButtons = [
  { side: "left", name: "Audience on the left", icon: "audienceLeft" },
  { side: "back", name: "Audience at the back", icon: "audienceBack" },
  { side: "right", name: "Audience on the right", icon: "audienceRight" },
] as const;

function getSizes({ min, max }: { min: number; max: number }) {
  const count = (max - min) / stageSizeLimits.step + 1;
  return Array.from({ length: count }, (_, i) => min + i * stageSizeLimits.step);
}

/** The size of the stage, and the sides with an audience besides the front. */
export default function StageControls({
  plot: { stage, audience = [] },
  onResize,
  onToggleAudience,
}: StageControlsProps) {
  return (
    <div className="stage-controls">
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
      <div className="audience-controls" role="group" aria-label="Audience">
        <span aria-hidden="true">Audience</span>
        {audienceButtons.map(({ side, name, icon }) => (
          <button
            key={side}
            type="button"
            className="icon-button"
            aria-label={name}
            title={name}
            aria-pressed={audience.includes(side)}
            onClick={() => onToggleAudience(side)}
          >
            <Icon name={icon} />
          </button>
        ))}
      </div>
    </div>
  );
}
