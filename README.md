# Stage Plot Builder

[![CI](https://github.com/theo-arampatzis/stage-plot-builder/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/theo-arampatzis/stage-plot-builder/actions/workflows/ci.yml)

A browser-based stage plot builder for bands and live sound crews.

A stage plot shows a venue's sound crew where each musician, microphone, amp and monitor goes on stage. This app lets you lay one out by dragging equipment onto a stage.

![Stage Plot Builder with a sample band setup and the bass amp selected](docs/screenshot.png)

## Features

- **Add equipment:** click or drag microphones, monitors, amplifiers and drum kits onto the stage.
- **Arrange and label:** drag items to move them, and select one to rename it.
- **Delete:** use the Delete button or key, or drag an item off the stage.
- **Undo and redo:** step back through up to 100 changes, including deletes and resets.
- **PNG export:** download a high-resolution image of your stage to print or send to a venue.
- **Autosave:** your stage is saved in your browser and restored when you return. There is no account or server.
- **Light and dark themes:** the app follows your system setting.

### Keyboard shortcuts

| Action | Shortcut |
| --- | --- |
| Undo | Cmd/Ctrl + Z |
| Redo | Shift + Cmd/Ctrl + Z, or Ctrl + Y |
| Delete selected item | Delete or Backspace |

## Getting started

You need [Node.js](https://nodejs.org/) 22.13 or later in the 22.x line, or 24 or later.

```bash
git clone https://github.com/theo-arampatzis/stage-plot-builder.git
cd stage-plot-builder
npm install
npm run dev
```

Then open the address shown in the terminal.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run the unit tests |
| `npm run test:e2e` | Run the browser tests |

The browser tests need a one-time download of their test browsers: `npx playwright install`.

## How it works

The app is built with React, TypeScript and Vite. React is its only runtime dependency; dragging, history and saving are written from scratch.

- **The stage is an SVG**, so it stays sharp at any size. Pointer positions are converted into stage coordinates, which keeps dragging accurate when the stage is scaled.
- **Dragging uses Pointer Events** in a custom hook shared by the equipment list and the stage.
- **Undo and redo use a pure reducer** that keeps past and future versions of the stage. Typing a label counts as one step.
- **Tests run on every push and pull request.** Vitest covers history, saving and stage limits; Playwright covers the main actions in Chromium, Firefox and WebKit.
- **Saved data is checked on load.** If it is damaged, the app opens with the sample setup.

| File | Responsibility |
| --- | --- |
| [`App.tsx`](src/App.tsx) | App state, shortcuts and controls |
| [`EquipmentPalette.tsx`](src/EquipmentPalette.tsx) | Equipment list |
| [`StageCanvas.tsx`](src/StageCanvas.tsx) | SVG stage and its items |
| [`useEquipmentDrag.ts`](src/useEquipmentDrag.ts) | Drag behavior |
| [`stageHistory.ts`](src/stageHistory.ts) | Undo and redo |
| [`stageStorage.ts`](src/stageStorage.ts) | Saving and loading |
| [`exportStage.ts`](src/exportStage.ts) | PNG export |
| [`stageGeometry.ts`](src/stageGeometry.ts) | Stage bounds and coordinates |
| [`equipment.ts`](src/equipment.ts) | Equipment types, defaults and sample setup |

## Roadmap

- Export to PDF
- Full keyboard control of items on the stage
- Rotation and more equipment, such as keyboards, DI boxes and power
- Input and channel list
- Live demo
