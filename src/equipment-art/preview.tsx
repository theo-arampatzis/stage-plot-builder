import { createRoot } from "react-dom/client";
import { equipment, equipmentKinds } from "../equipment";
import { characterIds } from "./characters";

// People appear once for every character.
const pictures = equipmentKinds.flatMap((kind) => {
  const options = equipment[kind].character ? characterIds : [undefined];
  return options.map((character) => ({ kind, character }));
});

// Development only: open /art-preview.html while `npm run dev` is running.
// The dashed frame is the item's box in the catalogue. The artwork should just fit inside it.
createRoot(document.getElementById("root")!).render(
  <main>
    <h1>Equipment artwork</h1>
    <div className="cards">
      {pictures.map(({ kind, character }) => {
        const { Art, box, name } = equipment[kind];
        const width = box.right - box.left;
        const height = box.bottom - box.top;

        return (
          <figure key={`${kind}-${character}`}>
            <svg
              viewBox={`${box.left - 4} ${box.top - 4} ${width + 8} ${height + 8}`}
              role="img"
              aria-label={name}
            >
              <rect
                x={box.left}
                y={box.top}
                width={width}
                height={height}
                fill="none"
                stroke="#f472b6"
                strokeWidth={0.4}
                strokeDasharray="2 1.5"
              />
              <Art character={character} />
            </svg>
            <figcaption>
              {name} ({width} × {height} cm)
            </figcaption>
          </figure>
        );
      })}
    </div>
  </main>,
);
