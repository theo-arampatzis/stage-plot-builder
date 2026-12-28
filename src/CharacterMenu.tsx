import type { StageItem } from "./equipment";
import { characterIds, characters, type CharacterId } from "./equipment-art/characters";
import Thumbnail from "./Thumbnail";
import { usePopover } from "./usePopover";

type CharacterMenuProps = {
  item: StageItem;
  onChange: (id: string, character: CharacterId) => void;
};

/** Changes who plays: every role can be any of the characters. */
export default function CharacterMenu({ item, onChange }: CharacterMenuProps) {
  const { id, kind, character } = item;
  const { isOpen, container, button, close, toggle } = usePopover();

  return (
    <div ref={container} className="character-menu">
      <button
        ref={button}
        type="button"
        className="character-button"
        aria-label={character ? `Character: ${characters[character].name}` : "Character"}
        title="Change the character"
        aria-expanded={isOpen}
        aria-controls="characters"
        onClick={toggle}
      >
        <Thumbnail kind={kind} character={character} isPortrait />
        <span className="character-text">Character</span>
      </button>
      <div id="characters" className="characters" role="group" aria-label="Characters" hidden={!isOpen}>
        {characterIds.map((option) => (
          <button
            key={option}
            type="button"
            aria-label={characters[option].name}
            title={characters[option].name}
            aria-pressed={option === character}
            onClick={() => {
              close();
              onChange(id, option);
            }}
          >
            <Thumbnail kind={kind} character={option} />
          </button>
        ))}
      </div>
    </div>
  );
}
