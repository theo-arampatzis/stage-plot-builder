import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import {
  channelLimit,
  channelTextLimits,
  connectionSuggestions,
  getChannelName,
  getDefaultChannelName,
  type ChannelText,
} from "./channels";
import { equipment } from "./equipment";
import { finishOnEnter } from "./finishOnEnter";
import Icon from "./Icon";
import type { StagePlot } from "./stagePlot";
import Thumbnail from "./Thumbnail";

type ChannelListProps = {
  plot: StagePlot;
  selectedId: string | null;
  onSelectItem: (id: string) => void;
  onAdd: () => void;
  onEdit: (id: string, field: ChannelText, text: string) => void;
  onEditEnd: () => void;
  onMove: (id: string, index: number) => void;
  onRemove: (id: string) => void;
  onToggleInImage: () => void;
};

type ChannelDrag = { id: string; pointerId: number; from: number; to: number };

// Dragging this close to the end of the list scrolls it.
const scrollEdge = 48;
const scrollStep = 12;

export default function ChannelList({
  plot,
  selectedId,
  onSelectItem,
  onAdd,
  onEdit,
  onEditEnd,
  onMove,
  onRemove,
  onToggleInImage,
}: ChannelListProps) {
  const { channels, items, channelsHidden } = plot;
  const isFull = channels.length >= channelLimit;
  const list = useRef<HTMLOListElement>(null);
  const [drag, setDrag] = useState<ChannelDrag | null>(null);
  const [message, setMessage] = useState("");
  const isAdding = useRef(false);

  useEffect(() => {
    if (!isAdding.current) return;

    isAdding.current = false;
    list.current?.querySelector<HTMLInputElement>("li:last-child .channel-name")?.focus();
  }, [channels.length]);

  // Shows the channels of an item that was selected on the stage.
  useEffect(() => {
    if (selectedId === null || list.current?.contains(document.activeElement)) return;
    list.current?.querySelector(".selected")?.scrollIntoView({ block: "nearest" });
  }, [selectedId]);

  /** The place in the list under the pointer, counted without the dragged channel. */
  function getTargetIndex(clientY: number, from: number) {
    const rows = [...(list.current?.children ?? [])];
    return rows.filter((row, index) => {
      const { top, height } = row.getBoundingClientRect();
      return index !== from && clientY > top + height / 2;
    }).length;
  }

  function startDrag(event: PointerEvent, id: string, from: number) {
    if (!event.isPrimary || event.button !== 0) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag({ id, pointerId: event.pointerId, from, to: from });
  }

  function continueDrag(event: PointerEvent) {
    if (drag?.pointerId !== event.pointerId || !list.current) return;

    const { top, bottom } = list.current.getBoundingClientRect();
    if (event.clientY < top + scrollEdge) list.current.scrollTop -= scrollStep;
    else if (event.clientY > bottom - scrollEdge) list.current.scrollTop += scrollStep;
    setDrag({ ...drag, to: getTargetIndex(event.clientY, drag.from) });
  }

  function finishDrag(event: PointerEvent) {
    if (drag?.pointerId !== event.pointerId) return;

    onMove(drag.id, drag.to);
    setDrag(null);
  }

  function moveWithKeys(event: KeyboardEvent, id: string, name: string, index: number) {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;

    event.preventDefault();
    const target = index + (event.key === "ArrowUp" ? -1 : 1);
    if (target < 0 || target >= channels.length) return;

    onMove(id, target);
    setMessage(`${name} is now channel ${target + 1}`);
  }

  function getDropClass(index: number) {
    if (!drag || drag.to === drag.from) return "";
    // The line is drawn above or below the row that the channel changes places with.
    if (index !== drag.to) return "";
    return drag.to < drag.from ? " drop-above" : " drop-below";
  }

  return (
    <section className="channel-panel" aria-label="Channel list">
      {channels.length === 0 ? (
        <p className="channels-empty">
          No channels yet. Mics, amps, drums and keys that you put on the stage are listed here.
        </p>
      ) : (
        <ol ref={list} className="channel-list" tabIndex={-1}>
          {channels.map((channel, index) => {
            const { id, itemId, connection, notes } = channel;
            const item = items.find((item) => item.id === itemId);
            const defaultName = getDefaultChannelName(channel, items);
            const name = getChannelName(channel, items);
            const number = index + 1;
            const isSelected = item !== undefined && item.id === selectedId;
            const select = () => {
              if (item && !isSelected) onSelectItem(item.id);
            };
            const getFieldProps = (field: ChannelText) => ({
              maxLength: channelTextLimits[field],
              onChange: (event: { currentTarget: HTMLInputElement }) =>
                onEdit(id, field, event.currentTarget.value),
              enterKeyHint: "done" as const,
              onKeyDown: finishOnEnter,
              onBlur: onEditEnd,
            });

            return (
              <li
                key={id}
                className={`${isSelected ? "selected" : ""}${drag?.id === id ? " dragged" : ""}${getDropClass(index)}`}
                data-category={item && equipment[item.kind].category}
                onFocus={select}
                onClick={select}
              >
                <button
                  type="button"
                  className="channel-handle"
                  aria-label={`Move channel ${number}, ${name || "unnamed"}`}
                  aria-description="Use the up and down arrow keys"
                  title="Drag to change the order"
                  onPointerDown={(event) => startDrag(event, id, index)}
                  onPointerMove={continueDrag}
                  onPointerUp={finishDrag}
                  onPointerCancel={() => setDrag(null)}
                  onKeyDown={(event) => moveWithKeys(event, id, name || "The channel", index)}
                >
                  <Icon name="drag" />
                  <span className="channel-number">{number}</span>
                </button>
                <span className="channel-picture">{item && <Thumbnail kind={item.kind} />}</span>
                <input
                  className="channel-name"
                  aria-label={`Channel ${number} name`}
                  placeholder={defaultName || "Name"}
                  value={channel.name ?? defaultName}
                  {...getFieldProps("name")}
                />
                <button
                  type="button"
                  className="icon-button"
                  aria-label={`Remove channel ${number}, ${name || "unnamed"}`}
                  title="Remove channel"
                  onClick={(event) => {
                    event.stopPropagation();
                    onRemove(id);
                    setMessage(`${name || "The channel"} removed`);
                    // The button disappears, so keep the keyboard in the list.
                    list.current?.focus({ preventScroll: true });
                  }}
                >
                  <Icon name="close" />
                </button>
                <input
                  aria-label={`Channel ${number} mic or DI`}
                  placeholder="Mic or DI"
                  list="connection-suggestions"
                  value={connection}
                  {...getFieldProps("connection")}
                />
                <input
                  aria-label={`Channel ${number} notes`}
                  placeholder="Notes"
                  value={notes}
                  {...getFieldProps("notes")}
                />
              </li>
            );
          })}
        </ol>
      )}
      <datalist id="connection-suggestions">
        {connectionSuggestions.map((suggestion) => (
          <option key={suggestion} value={suggestion} />
        ))}
      </datalist>
      <div className="channel-actions">
        <button
          type="button"
          aria-disabled={isFull}
          onClick={() => {
            if (isFull) return;
            isAdding.current = true;
            onAdd();
          }}
        >
          <Icon name="add" />
          Add channel
        </button>
        <label>
          <input type="checkbox" checked={!channelsHidden} onChange={onToggleInImage} />
          Include in downloads
        </label>
      </div>
      <p className="visually-hidden" role="status">
        {message}
      </p>
    </section>
  );
}
