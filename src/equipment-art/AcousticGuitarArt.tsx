import AcousticGuitar from "./AcousticGuitar";
import { GuitarStand, GuitarStandRests } from "./GuitarParts";

/** Acoustic guitar on a stand, facing the audience. */
export default function AcousticGuitarArt() {
  return (
    <g>
      <GuitarStand y={45} />
      <AcousticGuitar />
      <GuitarStandRests y={46} />
    </g>
  );
}
