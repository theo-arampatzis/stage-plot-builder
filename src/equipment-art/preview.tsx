import type { ComponentType } from "react";
import { createRoot } from "react-dom/client";
import DrumKitArt from "./DrumKitArt";
import GuitarAmpArt from "./GuitarAmpArt";
import GuitaristArt from "./GuitaristArt";
import MicrophoneArt from "./MicrophoneArt";

// Development only: open /art-preview.html while `npm run dev` is running.
const samples: [name: string, Art: ComponentType, viewBox: string][] = [
  ["Drum kit", DrumKitArt, "-95 -82 190 146"],
  ["Guitar amp", GuitarAmpArt, "-42 -32 84 65"],
  ["Microphone", MicrophoneArt, "-65 -52 130 100"],
  ["Guitarist", GuitaristArt, "-46 -30 108 83"],
];

createRoot(document.getElementById("root")!).render(
  <main>
    <h1>Equipment art samples</h1>
    <div className="cards">
      {samples.map(([name, Art, viewBox]) => (
        <figure key={name}>
          <svg viewBox={viewBox} role="img" aria-label={name}>
            <Art />
          </svg>
          <figcaption>{name}</figcaption>
        </figure>
      ))}
    </div>
    <h2>Together at the same scale</h2>
    <svg className="stage" viewBox="0 0 600 330" role="img" aria-label="Samples on a stage">
      <defs>
        <pattern id="grid" width={50} height={50} patternUnits="userSpaceOnUse">
          <path d="M50 0H0V50" fill="none" stroke="#dbe1ea" />
        </pattern>
      </defs>
      <rect width={600} height={330} fill="#fbfcfe" />
      <rect width={600} height={330} fill="url(#grid)" />
      <g transform="translate(300 95)"><DrumKitArt /></g>
      <g transform="translate(130 85)"><GuitarAmpArt /></g>
      <g transform="translate(470 85)"><GuitarAmpArt /></g>
      <g transform="translate(130 190)"><GuitaristArt /></g>
      <g transform="translate(300 262)"><MicrophoneArt /></g>
      <g transform="translate(130 272)"><MicrophoneArt /></g>
    </svg>
  </main>,
);
