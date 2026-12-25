import Dialog from "./Dialog";
import PlotPreview from "./PlotPreview";
import { describePlot, type StagePlot } from "./stagePlot";
import { templates } from "./templates";

type TemplatesDialogProps = {
  /** Returns whether the template was used. */
  onChoose: (plot: StagePlot) => boolean;
  onClose: () => void;
};

export default function TemplatesDialog({ onChoose, onClose }: TemplatesDialogProps) {
  return (
    <Dialog title="Choose a template" onClose={onClose}>
      <p>A ready-made stage with its channel list. You can change everything afterwards.</p>
      <ul className="template-list">
        {templates.map(({ id, description, plot }) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => {
                if (onChoose(plot)) onClose();
              }}
            >
              <span className="template-picture">
                <PlotPreview plot={plot} />
              </span>
              <span className="template-name">{plot.name}</span>
              <span>{description}</span>
              <span className="template-size">{describePlot(plot)}</span>
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
