const iconPaths = {
  panel: "M4 5h16v14H4zM9.5 5v14",
  undo: "M9 6L4.5 10.5L9 15M5 10.5h9a5 5 0 0 1 0 10h-3",
  redo: "M15 6l4.5 4.5L15 15M19 10.5h-9a5 5 0 0 0 0 10h3",
  download: "M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14",
  rotateLeft: "M5 4.5v5h5M5.5 9.5A7.5 7.5 0 1 1 4.6 14",
  rotateRight: "M19 4.5v5h-5M18.5 9.5A7.5 7.5 0 1 0 19.4 14",
  duplicate: "M9 9h11v11H9zM5.5 15H4V4h11v1.5",
  toFront: "M4 4h11v11H4z M18 9h2v11H9v-2",
  toBack: "M9 9h11v11H9z M9 15H4V4h11v5",
  add: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  plots: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  trash: "M5 7h14M9.5 7V4.5h5V7M7 7l.8 12.5h8.4L17 7M10.2 10.5v5.5M13.8 10.5v5.5",
  close: "M7 7l10 10M17 7L7 17",
  drag: "M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01",
  people: "M12 4a3.7 3.7 0 1 0 0 7.4a3.7 3.7 0 1 0 0-7.4zM4.8 20a7.2 7.2 0 0 1 14.4 0",
  channels: "M4.5 6h.01M9 6h11M4.5 12h.01M9 12h11M4.5 18h.01M9 18h11",
  more: "M5.5 12h.01M12 12h.01M18.5 12h.01",
  done: "M5 12.5l4.5 4.5L19 7.5",
  select: "M4 8V4h4M12 4h1M17 4h3v4M4 12v1M4 17v3h3M10.5 10.5l9 3.4-4 1.6-1.6 4z",
  grid: "M4 4h16v16H4zM9.33 4v16M14.67 4v16M4 9.33h16M4 14.67h16",
  moon: "M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z",
  sun: "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8zM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4",
  audienceLeft: "M9 5h11v14H9zM4.5 5v14",
  audienceBack: "M4 9.5h16v10H4zM4 5h16",
  audienceRight: "M4 5h11v14H4zM19.5 5v14",
  label: "M4 12V5h7l9 9-7 7zM8.2 9.2h.01",
  labelOff: "M4 12V5h7l9 9-7 7zM8.2 9.2h.01M20 4L4 20",
};

// The selected item on the layering icons.
const filledPaths: Partial<Record<keyof typeof iconPaths, string>> = {
  toFront: "M4 4h11v11H4z",
  toBack: "M4 4h11v5H9v6H4z",
};

export default function Icon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {filledPaths[name] && <path d={filledPaths[name]} fill="currentColor" />}
      <path d={iconPaths[name]} />
    </svg>
  );
}
