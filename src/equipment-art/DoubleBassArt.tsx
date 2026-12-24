import { bassBody, BowedInstrument, EndPin } from "./BowedParts";

/** Double bass, facing the audience. Drawn a little smaller than life. */
export default function DoubleBassArt() {
  return (
    <g>
      <EndPin y={70} length={9} />
      <BowedInstrument
        body={bassBody}
        wood={{ light: "#c8793c", mid: "#8c421a", dark: "#45190a" }}
        neckTop={-29}
        size={2.05}
      />
    </g>
  );
}
