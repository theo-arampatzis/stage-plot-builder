import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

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
  const [isOpen, setIsOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function closeOutside(event: Event) {
      if (!menu.current?.contains(event.target as Node)) setIsOpen(false);
    }

    // In the capture phase, so it also closes when the stage handles the event.
    window.addEventListener("pointerdown", closeOutside, true);
    window.addEventListener("focusin", closeOutside);
    return () => {
      window.removeEventListener("pointerdown", closeOutside, true);
      window.removeEventListener("focusin", closeOutside);
    };
  }, [isOpen]);

  function close() {
    setIsOpen(false);
    button.current?.focus();
  }

  return (
    <div
      ref={menu}
      className="download-menu"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) close();
      }}
    >
      <button
        ref={button}
        type="button"
        className="primary-button"
        aria-expanded={isOpen}
        aria-controls="download-formats"
        aria-disabled={isBusy}
        onClick={() => {
          if (!isBusy) setIsOpen((open) => !open);
        }}
      >
        <Icon name="download" />
        {isBusy ? "Preparing…" : "Download"}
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
