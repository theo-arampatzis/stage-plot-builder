# Stage Plot Builder

[![CI](https://github.com/theo-arampatzis/stage-plot-builder/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/theo-arampatzis/stage-plot-builder/actions/workflows/ci.yml)

A browser-based stage plot builder for bands and live sound crews.

A stage plot shows a venue's sound crew where each musician, microphone, amp and monitor goes on stage. This app lets you lay one out by dragging equipment onto a stage drawn to scale.

**[Open the live demo](https://theo-arampatzis.github.io/stage-plot-builder/)**

![Stage Plot Builder with a five-piece band on an 8 by 5 metre stage and the singer selected](docs/screenshot.png)

![The channel list beside the stage, with a picture, name, mic and notes for every channel](docs/channel-list.png)

![The same stage in the dark theme, with the audio gear lit from behind in the equipment list](docs/dark-theme.png)

![The dark theme on a phone: adding a person with the phone upright, and editing the singer with it on its side](docs/phone.png)

## Features

- **100 pieces of equipment, drawn for this project:** drums, percussion, guitars, basses, keys, strings, winds, folk instruments, amps, mics, audio gear and furniture, with categories and search.
- **People have their own panel:** choose one of six women and men, then what they play. Until you choose, everyone you add is someone else.
- **Six templates:** start from an empty stage, or from a rock, jazz, electronic, acoustic, folk or funk band with its channel list.
- **To scale:** set the stage's width and depth in metres. Equipment has a fixed size, close to the real one, so you can see what fits. Only the smallest items are drawn larger, so they stay readable.
- **Audience on any side:** the front always has one; add the left, the right or the back.
- **Full editing:** move, turn, duplicate, rename and layer items, or hide their labels.
- **Snapping grid:** items line up with a half-metre grid and the stage's centre lines.
- **Channel list:** the mics and instruments that the sound engineer connects are listed as you place them. Rename, reorder and add channels, choose the mic or DI box, and add notes.
- **PDF and PNG export:** download A4 pages that are ready to print, or one high-resolution image, with the plot's name and channel list.
- **Several saved plots:** keep one for each band or venue, with a picture of every stage. Open, copy, rename or delete them.
- **Several items at once:** drag a box around them, use Shift or tap **Select several**, then move, turn, duplicate or delete them together.
- **Custom items:** a plain platform for a riser, a prop or anything else, with your own name and size.
- **Undo and redo:** step back through up to 100 changes.
- **Autosave:** your plots are saved in your browser and restored when you return. There is no account or server.
- **Keyboard and screen reader support:** items on the stage can be reached, edited and heard without a mouse.
- **Zoom:** pinch, or use the buttons. Scroll to move around, or drag with a finger.
- **Works on phones,** upright or on their side, and has a light and a dark theme.

### Keyboard shortcuts

Use Tab to reach an item on the stage and Enter to select it. Then:

| Action | Shortcut |
| --- | --- |
| Move by 5 cm, or 50 cm | Arrow keys, or Shift + arrow keys |
| Turn right or left | R, or Shift + R |
| Duplicate | Cmd/Ctrl + D |
| Select several items | Drag around them, Shift + click, or Shift + Enter |
| Add more items to the selection | Shift + drag around them |
| Delete | Delete or Backspace |
| Deselect | Escape |
| Undo | Cmd/Ctrl + Z |
| Redo | Shift + Cmd/Ctrl + Z, or Ctrl + Y |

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

The app is built with React, TypeScript and Vite. React is its only runtime dependency; dragging, snapping, history and export are written from scratch.

- **The stage is an SVG where one unit is one centimetre.** Pointer positions are converted into stage coordinates, which keeps dragging accurate at any screen size.
- **Every item is a React component that draws SVG,** so the artwork stays sharp in print. Adding an item takes one drawing and one entry in the catalogue.
- **Edits are pure functions** that take a plot and return a new one. A reducer keeps the past and future versions, and groups steps such as typing a label or holding an arrow key.
- **Dragging uses Pointer Events,** with one hook for moving equipment and another for the turn handle.
- **Saved data is checked on load,** and plots saved by earlier versions are converted. If the data is damaged, the app opens with an empty stage.
- **Tests run on every push and pull request.** Vitest covers the editing, geometry, history and storage logic; Playwright covers the main actions in Chromium, Firefox and WebKit.

| File | Responsibility |
| --- | --- |
| [`App.tsx`](src/App.tsx) | App state, and putting the parts together |
| [`StageCanvas.tsx`](src/StageCanvas.tsx) | The SVG stage and its items |
| [`EquipmentPalette.tsx`](src/EquipmentPalette.tsx) | Equipment list with categories and search |
| [`PeoplePalette.tsx`](src/PeoplePalette.tsx) | The musicians: who it is, and what they play |
| [`SelectionBar.tsx`](src/SelectionBar.tsx) | Controls for the selected item |
| [`MoreMenu.tsx`](src/MoreMenu.tsx) | Stage settings on phones |
| [`ChannelList.tsx`](src/ChannelList.tsx) | The editable channel list |
| [`PlotsDialog.tsx`](src/PlotsDialog.tsx) | The window with all saved plots |
| [`TemplatesDialog.tsx`](src/TemplatesDialog.tsx) | The window with all templates |
| [`equipment.ts`](src/equipment.ts) | Equipment catalogue |
| [`equipment-art/`](src/equipment-art) | The drawings |
| [`characters.ts`](src/equipment-art/characters.ts) | The six characters |
| [`templates.ts`](src/templates.ts) | The six ready-made stages |
| [`stageEditing.ts`](src/stageEditing.ts) | Editing functions |
| [`channels.ts`](src/channels.ts) | Which channels each item needs, and editing them |
| [`stageGeometry.ts`](src/stageGeometry.ts) | Sizes, limits, snapping and coordinates |
| [`stageHistory.ts`](src/stageHistory.ts) | Undo and redo |
| [`stageStorage.ts`](src/stageStorage.ts) | Saving, loading and converting |
| [`useEquipmentDrag.ts`](src/useEquipmentDrag.ts) | Dragging equipment |
| [`useTurnHandle.ts`](src/useTurnHandle.ts) | Turning by hand |
| [`useGroupFrame.ts`](src/useGroupFrame.ts) | The frame around several items |
| [`useSelection.ts`](src/useSelection.ts) | Which items are selected |
| [`useSelectionBox.ts`](src/useSelectionBox.ts) | Drawing a box around items |
| [`useShortcuts.ts`](src/useShortcuts.ts) | Keyboard shortcuts |
| [`useStageView.ts`](src/useStageView.ts) | Zooming and moving around the stage |
| [`exportStage.ts`](src/exportStage.ts) | Pictures of the stage, and PNG export |
| [`exportChannels.ts`](src/exportChannels.ts) | The channel list in downloads |
| [`exportPdf.ts`](src/exportPdf.ts) | Laying out the A4 pages |
| [`pdf.ts`](src/pdf.ts) | Writing the PDF file |

While `npm run dev` is running, `/art-preview.html` shows every drawing up close.

## Licence

The code and the drawings are available under the [MIT licence](LICENSE).

This is an independent project. It isn't connected to or endorsed by any instrument or equipment maker. Some brand and model names work as search words, only to help people find the right type of item. Those names belong to their owners, and the MIT licence gives no rights to them or to any maker's designs.
