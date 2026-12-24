import { Bow, BowedInstrument, EndPin, violinBody } from "./BowedParts";

/** Cello with its bow, facing the audience. */
export default function CelloArt() {
  return (
    <g>
      <EndPin y={54} length={9} />
      <BowedInstrument
        body={violinBody}
        wood={{ light: "#dd8442", mid: "#a8481a", dark: "#57200d" }}
        neckTop={-30}
        size={1.6}
      />
      <g transform="translate(29 14) rotate(5)">
        <Bow />
      </g>
    </g>
  );
}
