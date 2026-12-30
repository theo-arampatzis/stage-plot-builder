import { peopleKinds } from "./equipment";
import { characterIds, characters, type CharacterId } from "./equipment-art/characters";
import EquipmentCards, { type EquipmentCardsProps } from "./EquipmentCards";
import Thumbnail from "./Thumbnail";

type PeoplePaletteProps = EquipmentCardsProps & {
  onChooseCharacter: (character: CharacterId) => void;
};

/** The musicians: first who it is, then what they play. */
export default function PeoplePalette({ onChooseCharacter, ...cards }: PeoplePaletteProps) {
  return (
    <section id="people-panel" className="people-palette" aria-label="People">
      <div className="people-faces" role="group" aria-labelledby="people-who">
        <h2 id="people-who">Who is it?</h2>
        {characterIds.map((id) => (
          <button
            key={id}
            type="button"
            aria-label={characters[id].name}
            title={characters[id].name}
            aria-pressed={id === cards.character}
            onClick={() => onChooseCharacter(id)}
          >
            <Thumbnail kind="musician" character={id} isPortrait />
          </button>
        ))}
      </div>
      <div className="people-roles" role="group" aria-labelledby="people-role">
        <h2 id="people-role">What do they play?</h2>
        <EquipmentCards {...cards} kinds={peopleKinds} />
      </div>
    </section>
  );
}
