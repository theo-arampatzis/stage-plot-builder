import Icon from "./Icon";
import { usePopover } from "./usePopover";

export type DownloadFormat = "png" | "pdf";

const formats = [
  { id: "pdf", name: "PDF", text: "A4 pages, ready to print" },
  { id: "png", name: "PNG", text: "One image, for messages" },
] as const;

type DownloadMenuProps = {
  isBusy: boolean;
  onDownload: (format: DownloadFormat) => void;
};

export default function DownloadMenu({ isBusy, onDownload }: DownloadMenuProps) {
  const { isOpen, container, button, close, toggle } = usePopover();

  return (
    <div ref={container} className="download-menu">
      <button
        ref={button}
        type="button"
        className="primary-button"
        aria-expanded={isOpen}
        aria-controls="download-formats"
        aria-disabled={isBusy}
        onClick={() => {
          if (!isBusy) toggle();
        }}
      >
        <Icon name="download" />
        <span className="download-text">{isBusy ? "Preparing…" : "Download"}</span>
      </button>
      <div id="download-formats" className="download-formats" hidden={!isOpen}>
        {formats.map(({ id, name, text }) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              close();
              onDownload(id);
            }}
          >
            <span className="format-name">{name}</span>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
