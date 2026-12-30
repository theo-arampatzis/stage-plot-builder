import type { ComponentProps } from "react";
import Icon from "./Icon";
import StageControls from "./StageControls";
import { usePopover } from "./usePopover";
import type { Theme } from "./useTheme";

type MoreMenuProps = ComponentProps<typeof StageControls> & {
  isGridOn: boolean;
  theme: Theme;
  canClear: boolean;
  onToggleGrid: () => void;
  onToggleTheme: () => void;
  onClear: () => void;
};

/** What is only set once in a while, which phones have no room for on the screen. */
export default function MoreMenu({
  isGridOn,
  theme,
  canClear,
  onToggleGrid,
  onToggleTheme,
  onClear,
  ...stageControls
}: MoreMenuProps) {
  const { isOpen, container, button, close, toggle } = usePopover();

  return (
    <div ref={container} className="more-menu">
      <button
        ref={button}
        type="button"
        className="icon-button"
        aria-label="Stage settings"
        title="Stage settings"
        aria-expanded={isOpen}
        aria-controls="stage-settings"
        onClick={toggle}
      >
        <Icon name="more" />
      </button>
      <div
        id="stage-settings"
        className="stage-settings"
        role="group"
        aria-label="Stage settings"
        hidden={!isOpen}
      >
        <StageControls {...stageControls} />
        <div className="stage-settings-actions">
          <button type="button" aria-pressed={isGridOn} onClick={onToggleGrid}>
            <Icon name="grid" />
            Grid
          </button>
          <button type="button" onClick={onToggleTheme}>
            <Icon name={theme === "dark" ? "sun" : "moon"} />
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
          <button
            type="button"
            aria-disabled={!canClear}
            onClick={() => {
              if (!canClear) return;
              close();
              onClear();
            }}
          >
            <Icon name="trash" />
            Clear stage
          </button>
        </div>
      </div>
    </div>
  );
}
