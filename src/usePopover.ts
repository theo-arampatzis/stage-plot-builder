import { useEffect, useRef, useState } from "react";

/** A small menu below a button. It closes with Escape, or when something outside it is used. */
export function usePopover() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function closeOutside(event: Event) {
      if (!container.current?.contains(event.target as Node)) setIsOpen(false);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      // Otherwise it would also deselect the item on the stage.
      event.stopPropagation();
      event.preventDefault();
      setIsOpen(false);
      button.current?.focus();
    }

    // On the window, because Safari doesn't focus a button that is clicked.
    window.addEventListener("keydown", closeOnEscape, true);
    // In the capture phase, so it also closes when the stage handles the event.
    window.addEventListener("pointerdown", closeOutside, true);
    window.addEventListener("focusin", closeOutside);
    return () => {
      window.removeEventListener("keydown", closeOnEscape, true);
      window.removeEventListener("pointerdown", closeOutside, true);
      window.removeEventListener("focusin", closeOutside);
    };
  }, [isOpen]);

  function close() {
    setIsOpen(false);
    button.current?.focus();
  }

  return { isOpen, container, button, close, toggle: () => setIsOpen((open) => !open) };
}
