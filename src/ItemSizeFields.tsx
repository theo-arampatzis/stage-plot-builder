import { useEffect, useRef, useState } from "react";
import type { StageItem } from "./equipment";
import { finishOnEnter } from "./finishOnEnter";
import { defaultItemSize, parseMetres, type ItemSize } from "./itemSize";

type SizeFieldProps = { name: string; value: number; onChange: (value: number) => void };

/** Changes the size when the field is left, so the item doesn't jump while typing. */
function SizeField({ name, value, onChange }: SizeFieldProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const isTyping = draft !== null;

  // A phone selects a tapped item, which removes this field, before the field loses its focus.
  useEffect(() => {
    if (!isTyping) return;

    function finish(event: PointerEvent) {
      if (event.target !== input.current) input.current?.blur();
    }
    window.addEventListener("pointerdown", finish, true);
    return () => window.removeEventListener("pointerdown", finish, true);
  }, [isTyping]);

  return (
    <input
      ref={input}
      aria-label={name}
      title={name}
      inputMode="decimal"
      enterKeyHint="done"
      autoComplete="off"
      maxLength={6}
      value={draft ?? String(value / 100)}
      onFocus={(event) => event.currentTarget.select()}
      onChange={(event) => setDraft(event.currentTarget.value)}
      onKeyDown={(event) => {
        finishOnEnter(event);
        const isUndo = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z";
        if (!isTyping || (!isUndo && event.key !== "Escape")) return;
        // Takes back what was typed, instead of the last change to the stage.
        event.preventDefault();
        event.stopPropagation();
        setDraft(null);
      }}
      onBlur={() => {
        const typed = draft === null ? null : parseMetres(draft);
        setDraft(null);
        if (typed !== null) onChange(typed);
      }}
    />
  );
}

type ItemSizeFieldsProps = { item: StageItem; onResize: (id: string, size: ItemSize) => void };

/** The real width and depth of a custom item, in metres. */
export default function ItemSizeFields({ item, onResize }: ItemSizeFieldsProps) {
  const { id, size = defaultItemSize } = item;

  return (
    <div className="item-size" role="group" aria-label="Size">
      <SizeField
        name="Width in metres"
        value={size.width}
        onChange={(width) => onResize(id, { ...size, width })}
      />
      <span aria-hidden="true">×</span>
      <SizeField
        name="Depth in metres"
        value={size.depth}
        onChange={(depth) => onResize(id, { ...size, depth })}
      />
      <span aria-hidden="true">m</span>
    </div>
  );
}
