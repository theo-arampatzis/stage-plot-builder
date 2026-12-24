import { Bow, BowedInstrument, violinBody } from "./BowedParts";

/** Violin with its bow, facing the audience. Drawn slightly larger than life. */
export default function ViolinArt() {
  return (
    <g>
      <BowedInstrument
        body={violinBody}
        wood={{ light: "#e8954a", mid: "#bf5a20", dark: "#6e2710" }}
        neckTop={-32.5}
        hasChinRest
      />
      <g transform="translate(19 0) rotate(5)">
        <Bow />
      </g>
    </g>
  );
}
