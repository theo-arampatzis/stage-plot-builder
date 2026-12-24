const iconPaths = {
  panel: "M4 5h16v14H4zM9.5 5v14",
  undo: "M9 6L4.5 10.5L9 15M5 10.5h9a5 5 0 0 1 0 10h-3",
  redo: "M15 6l4.5 4.5L15 15M19 10.5h-9a5 5 0 0 0 0 10h3",
  download: "M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14",
  rotateLeft: "M5 4.5v5h5M5.5 9.5A7.5 7.5 0 1 1 4.6 14",
  rotateRight: "M19 4.5v5h-5M18.5 9.5A7.5 7.5 0 1 0 19.4 14",
  duplicate: "M9 9h11v11H9zM5.5 15H4V4h11v1.5",
  toFront: "M12 15V4M7.5 8.5L12 4l4.5 4.5M4 15v5h16v-5",
  toBack: "M12 9v11M7.5 15.5L12 20l4.5-4.5M4 9V4h16v5",
  label: "M4 12V5h7l9 9-7 7zM8.2 9.2h.01",
  labelOff: "M4 12V5h7l9 9-7 7zM8.2 9.2h.01M20 4L4 20",
};

export default function Icon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  );
}
