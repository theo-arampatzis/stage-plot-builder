import { useLayoutEffect, useRef, type ReactNode } from "react";
import Icon from "./Icon";

type DialogProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
};

/** A window over the page, which closes with its button, Escape or a click beside it. */
export default function Dialog({ title, onClose, children }: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const isPressedOutside = useRef(false);

  // A layout effect closes the window before it leaves the page, which returns the keyboard focus.
  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    // Otherwise a phone would open its keyboard for the first text field.
    heading.current?.focus();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="dialog"
      aria-labelledby="dialog-heading"
      onClose={() => {
        // In development, React closes and reopens it once.
        if (!dialog.current?.open) onClose();
      }}
      // Selecting text can end outside the window, which shouldn't close it.
      onPointerDown={(event) => {
        isPressedOutside.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (isPressedOutside.current && event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-content">
        <header>
          <h2 id="dialog-heading" ref={heading} tabIndex={-1}>
            {title}
          </h2>
          <button
            type="button"
            className="icon-button"
            aria-label="Close"
            title="Close"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
