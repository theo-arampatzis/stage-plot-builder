type MalletRowsOptions = {
  naturals: number;
  /** The lowest note. */
  first: "A" | "C" | "F" | "G";
  width: number;
  /** Lengths of the lowest and of the highest bar. */
  naturalLength: [low: number, high: number];
  sharpLength: [low: number, high: number];
};

const notes = ["C", "D", "E", "F", "G", "A", "B"];

/** Places for the bars. The player is at the top, so the low notes are on the right. */
export function getMalletRows({ naturals, first, width, naturalLength, sharpLength }: MalletRowsOptions) {
  const pitch = width / naturals;
  const at = ([low, high]: [number, number], part: number) => low + (high - low) * part;
  const start = notes.indexOf(first);

  return {
    pitch,
    naturals: Array.from({ length: naturals }, (_, i) => ({
      x: width / 2 - pitch * (i + 0.5),
      length: at(naturalLength, i / (naturals - 1)),
    })),
    sharps: Array.from({ length: naturals - 1 }, (_, i) => ({
      x: width / 2 - pitch * (i + 1),
      length: at(sharpLength, (i + 0.5) / (naturals - 1)),
      note: notes[(start + i) % 7],
    })).filter(({ note }) => note !== "E" && note !== "B"),
  };
}
