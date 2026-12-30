import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";

// Most tests start with this band, saved in the format of an earlier version.
const sampleBand = {
  name: "",
  stage: { width: 800, height: 500 },
  items: [
    { id: "drum-kit", kind: "drum-kit", x: 400, y: 90, label: "Drum kit" },
    { id: "guitar-amp", kind: "guitar-amp", x: 170, y: 80, label: "Guitar amp" },
    { id: "bass-amp", kind: "bass-amp", x: 640, y: 80, label: "Bass amp" },
    { id: "guitarist", kind: "guitarist", x: 170, y: 220, label: "Guitarist" },
    { id: "backing-vocal", kind: "vocal-mic", x: 170, y: 345, label: "Backing vocal" },
    { id: "lead-vocal", kind: "vocal-mic", x: 400, y: 325, label: "Lead vocal" },
    { id: "backing-monitor", kind: "floor-monitor", x: 170, y: 447, label: "Backing monitor" },
    { id: "vocal-monitor", kind: "floor-monitor", x: 400, y: 447, label: "Vocal monitor" },
    { id: "bass-monitor", kind: "floor-monitor", x: 640, y: 447, label: "Bass monitor" },
  ],
};
const sampleSize = sampleBand.items.length;
const items = (page: Page) => page.locator(".stage-item");
const labelField = (page: Page) => page.getByRole("textbox", { name: "Label", exact: true });
// Stage items are buttons too, so look for equipment cards in the panel only.
const card = (page: Page, name: string) =>
  page.locator("#equipment-panel, #people-panel").getByRole("button", { name, exact: true });
const item = (page: Page, label: string) => items(page).filter({ hasText: label });

function stagePoint(page: Page, x: number, y: number) {
  return page.locator(".stage-canvas").evaluate(
    (svg: SVGSVGElement, [x, y]) => {
      const point = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM()!);
      return { x: point.x, y: point.y };
    },
    [x, y],
  );
}

async function clickStage(page: Page, x: number, y: number) {
  const point = await stagePoint(page, x, y);
  await page.mouse.click(point.x, point.y);
}

async function drag(page: Page, from: { x: number; y: number }, to: { x: number; y: number }) {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(to.x, to.y, { steps: 5 });
  await page.mouse.up();
}

// The End key doesn't move the text cursor in every browser on macOS.
async function placeCursorAtEnd(page: Page) {
  await labelField(page).focus();
  await labelField(page).evaluate((input: HTMLInputElement) =>
    input.setSelectionRange(input.value.length, input.value.length),
  );
}

async function showPeople(page: Page) {
  await page.getByRole("button", { name: "People", exact: true }).click();
}

async function dragFromPanel(page: Page, name: string, x: number, y: number) {
  await card(page, name).scrollIntoViewIfNeeded();
  const button = await card(page, name).boundingBox();
  await drag(page, { x: button!.x + 20, y: button!.y + 20 }, await stagePoint(page, x, y));
}

function showChannels(page: Page) {
  return page.getByRole("button", { name: /^Channels/ }).click();
}

const channelNames = (page: Page) =>
  page
    .locator(".channel-name")
    .evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).value));

async function download(page: Page, format: "PNG" | "PDF", fileName: string) {
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: /^Download/ }).click();
  await page.getByRole("button", { name: format }).click();
  const file = await download;
  // WebKit on Linux replaces spaces in file names.
  expect(file.suggestedFilename().replaceAll("_", " ")).toBe(fileName);
  return readFile(await file.path());
}

function exportPng(page: Page, fileName = "stage-plot.png") {
  return download(page, "PNG", fileName);
}

/** The paper size of every page, in whole millimetres. */
async function getPdfPages(page: Page, fileName = "stage-plot.pdf") {
  const text = (await download(page, "PDF", fileName)).toString("latin1");
  expect(text.startsWith("%PDF-")).toBe(true);
  return [...text.matchAll(/\/MediaBox \[0 0 (\S+) (\S+)\]/g)].map(([, width, height]) =>
    [width, height].map((points) => Math.round((Number(points) / 72) * 25.4)).join(" × "),
  );
}

// Safari's engine renders gradients with tiny variations, so exact bytes can't be compared.
function largestColorDifference(page: Page, images: Buffer[]) {
  return page.evaluate(
    async (sources) => {
      const [a, b] = await Promise.all(
        sources.map(async (source) => {
          const image = new Image();
          image.src = `data:image/png;base64,${source}`;
          await image.decode();
          const canvas = document.createElement("canvas");
          canvas.width = image.width;
          canvas.height = image.height;
          const context = canvas.getContext("2d")!;
          context.drawImage(image, 0, 0);
          return context.getImageData(0, 0, image.width, image.height).data;
        }),
      );
      return a.reduce((largest, value, i) => Math.max(largest, Math.abs(value - b[i])), 0);
    },
    images.map((image) => image.toString("base64")),
  );
}

test.use({
  storageState: async ({ baseURL }, provide) => {
    const saved = { name: "stage-plot-builder:plot:v3", value: JSON.stringify(sampleBand) };
    await provide({ cookies: [], origins: [{ origin: baseURL!, localStorage: [saved] }] });
  },
});

let brokenEvents = 0;

test.beforeEach(async ({ page, browserName }) => {
  brokenEvents = 0;
  if (browserName === "webkit") {
    await page.exposeFunction("reportBrokenEvent", () => brokenEvents++);
    await page.addInitScript(() => {
      const report = (window as unknown as { reportBrokenEvent: () => void }).reportBrokenEvent;
      const listener = (event: PointerEvent) => {
        if (Number.isNaN(event.clientX)) report();
      };
      for (const type of ["pointerdown", "pointermove", "pointerup"] as const) {
        window.addEventListener(type, listener, true);
      }
    });
  }
  await page.goto("/");
  await expect(items(page)).toHaveCount(sampleSize);
});

test.afterEach(() => {
  const testInfo = test.info();
  if (brokenEvents === 0 || testInfo.status === testInfo.expectedStatus) return;
  const description = `The test browser sent ${brokenEvents} mouse event(s) without a position, so this may not be the app's fault.`;
  testInfo.annotations.push({ type: "broken mouse event", description });
  console.log(`${testInfo.title}: ${description}`);
});

/** Opens the app as on a first visit. */
async function startEmpty(page: Page) {
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByRole("heading", { name: "Start your stage plot" })).toBeVisible();
}

test("starts empty, and fills the stage with a template", async ({ page }) => {
  await startEmpty(page);
  await expect(items(page)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Clear stage" })).toBeDisabled();

  const choose = page.getByRole("button", { name: "Choose a template" });
  const templates = page.getByRole("dialog", { name: "Choose a template" });
  await choose.click();
  await page.keyboard.press("Escape");
  await expect(templates).toBeHidden();

  await choose.click();
  await templates.getByRole("button", { name: /^Jazz trio/ }).click();
  await expect(templates).toBeHidden();
  await expect(choose).toBeHidden();
  await expect(item(page, "Double bass")).toHaveCount(1);
  await expect(page.getByLabel("Plot name")).toHaveValue("Jazz trio");
  await expect(page.locator(".stage-canvas")).toBeFocused();
  await showChannels(page);
  expect(await channelNames(page)).toContain("Piano L");

  await page.getByRole("button", { name: "Undo" }).click();
  await expect(choose).toBeVisible();
  await page.getByRole("button", { name: "Redo" }).click();
  await page.reload();
  await expect(item(page, "Double bass")).toHaveCount(1);
});

test("drops equipment through the message on an empty stage", async ({ page }) => {
  await startEmpty(page);
  await dragFromPanel(page, "Cajón", 400, 220);
  await expect(items(page)).toHaveCount(1);
  await expect(page.getByRole("button", { name: "Choose a template" })).toBeHidden();
});

test("makes a new plot from a template, and keeps the open one", async ({ page }) => {
  await page.getByLabel("Plot name").fill("My band");
  await page.getByRole("button", { name: "My plots" }).click();
  await page.getByRole("button", { name: "From a template" }).click();
  await page.getByRole("button", { name: /^Folk group/ }).click();
  await expect(item(page, "Bouzouki")).toHaveCount(1);
  await page.getByRole("button", { name: "My plots" }).click();
  await page.getByRole("button", { name: "Open My band" }).click();
  await expect(items(page)).toHaveCount(sampleSize);
});

test("adds equipment by click and by drag", async ({ page }) => {
  await card(page, "Vocal mic").click();
  await expect(item(page, "Vocal mic")).toHaveCount(1);

  await dragFromPanel(page, "Floor monitor", 600, 300);
  await expect(item(page, "Floor monitor")).toHaveCount(1);
  await expect(items(page)).toHaveCount(sampleSize + 2);
});

test("moves an item, and removes it when dragged off the stage", async ({ page }) => {
  const label = item(page, "Guitar amp").locator("text");
  const before = await label.boundingBox();
  const target = await stagePoint(page, 80, 60);
  await drag(page, await stagePoint(page, 170, 80), target);
  await expect.poll(async () => (await label.boundingBox())!.x).toBeLessThan(before!.x - 20);

  await drag(page, target, await stagePoint(page, 300, 550));
  await expect(item(page, "Guitar amp")).toHaveCount(0);
});

test("cancels a drag that ends without a position", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", ({ message }) => errors.push(message));
  const art = item(page, "Guitar amp").locator("> g");
  const before = (await art.getAttribute("transform"))!;
  const from = await stagePoint(page, 170, 80);
  const to = await stagePoint(page, 80, 60);

  await page.evaluate(() => {
    const breakRelease = (event: PointerEvent) => {
      Object.defineProperty(event, "clientX", { value: NaN });
      Object.defineProperty(event, "clientY", { value: NaN });
    };
    window.addEventListener("pointerup", breakRelease, { capture: true, once: true });
  });
  await drag(page, from, to);
  await expect(art).toHaveAttribute("transform", before);
  await expect(page.getByRole("button", { name: "Undo" })).toBeDisabled();
  expect(errors).toEqual([]);

  // The next drag works as usual.
  await drag(page, from, to);
  await expect(art).not.toHaveAttribute("transform", before);
});

test("deletes with the button and keys, but not while typing", async ({ page }) => {
  await clickStage(page, 170, 80);
  await page.getByRole("button", { name: "Delete" }).click();
  await expect(items(page)).toHaveCount(sampleSize - 1);

  await clickStage(page, 640, 80);
  await placeCursorAtEnd(page);
  await labelField(page).press("Backspace");
  await expect(labelField(page)).toHaveValue("Bass am");
  await expect(items(page)).toHaveCount(sampleSize - 1);

  await clickStage(page, 640, 80);
  await page.keyboard.press("Delete");
  await expect(items(page)).toHaveCount(sampleSize - 2);
});

test("undoes and redoes a rename as one step", async ({ page }) => {
  await clickStage(page, 170, 80);
  await placeCursorAtEnd(page);
  await labelField(page).pressSequentially(" left");
  await expect(labelField(page)).toHaveValue("Guitar amp left");

  await page.keyboard.press("ControlOrMeta+z");
  await expect(labelField(page)).toHaveValue("Guitar amp");
  await expect(page.getByRole("button", { name: "Undo" })).toBeDisabled();

  await page.keyboard.press("ControlOrMeta+Shift+z");
  await expect(labelField(page)).toHaveValue("Guitar amp left");
});

test("restores the stage after a refresh, and clears it", async ({ page }) => {
  await card(page, "Vocal mic").click();
  await labelField(page).fill("Saxophone");
  await page.reload();
  await expect(item(page, "Saxophone")).toHaveCount(1);

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Clear stage" }).click();
  await expect(items(page)).toHaveCount(0);
  await showChannels(page);
  await expect(page.locator(".channel-name")).toHaveCount(0);
});

test("exports a PNG without the grid and the selection", async ({ page }) => {
  await showChannels(page);
  await page.getByLabel("Include in downloads").uncheck();
  const unselected = await exportPng(page);
  expect(unselected.readUInt32BE(16)).toBe(2400);
  expect(unselected.readUInt32BE(20)).toBe(1600);

  await clickStage(page, 170, 80);
  await expect(page.locator(".selection-frame")).toHaveCount(1);
  expect(await largestColorDifference(page, [unselected, await exportPng(page)])).toBeLessThan(6);

  await page.emulateMedia({ colorScheme: "dark" });
  expect(await largestColorDifference(page, [unselected, await exportPng(page)])).toBeLessThan(6);

  await labelField(page).fill('Bass & <DI> "Ω"');
  expect(await largestColorDifference(page, [unselected, await exportPng(page)])).toBeGreaterThan(50);
});

test("fits the window, and hiding the panel gives the stage more room", async ({ page }) => {
  const stage = page.locator(".stage-canvas");
  const panel = page.locator("#equipment-panel");
  const toggle = page.getByRole("button", { name: "Side panel" });
  const size = await stage.boundingBox();
  const viewport = page.viewportSize()!;
  expect(size!.y + size!.height).toBeLessThanOrEqual(viewport.height);

  await page.setViewportSize({ width: 1000, height: 800 });
  const before = await stage.boundingBox();
  await toggle.click();
  await expect(panel).toBeHidden();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect.poll(async () => (await stage.boundingBox())!.width).toBeGreaterThan(before!.width);

  await toggle.click();
  await expect(panel).toBeVisible();
});

test("turns the label with its item, and keeps it readable", async ({ page }) => {
  await clickStage(page, 170, 220);
  const guitarist = item(page, "Guitarist");
  const getPlaces = async () => {
    const picture = (await guitarist.locator("rect").first().boundingBox())!;
    const label = (await guitarist.locator("> text").boundingBox())!;
    return { picture, label };
  };
  const turnRight = async () => {
    const handle = (await page.locator(".rotate-handle").boundingBox())!;
    const from = { x: handle.x + handle.width / 2, y: handle.y + handle.height / 2 };
    const middle = await stagePoint(page, 170, 220);
    await drag(page, from, { x: middle.x - (from.y - middle.y), y: middle.y + (from.x - middle.x) });
  };

  // A quarter turn to the right puts the label on the left, along the item.
  await turnRight();
  await expect(guitarist.locator("> text")).toHaveAttribute("transform", /rotate\(90\)/);
  const quarter = await getPlaces();
  expect(quarter.label.x + quarter.label.width / 2).toBeLessThan(quarter.picture.x);
  expect(quarter.label.height).toBeGreaterThan(quarter.label.width);

  // Half a turn puts it above the item, still the right way up.
  await turnRight();
  await expect(guitarist.locator("> text")).toHaveAttribute("transform", /rotate\(0\)/);
  const half = await getPlaces();
  expect(half.label.y + half.label.height / 2).toBeLessThan(half.picture.y);
});

test("follows the device's theme until another one is chosen", async ({ page }) => {
  const background = () => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
  const light = "rgb(255, 255, 255)";
  const dark = "rgb(27, 31, 38)";
  await page.emulateMedia({ colorScheme: "dark" });
  await expect.poll(background).toBe(dark);
  await page.emulateMedia({ colorScheme: "light" });
  await expect.poll(background).toBe(light);

  await page.getByRole("button", { name: "Dark mode" }).click();
  expect(await background()).toBe(dark);
  await expect(page.getByRole("button", { name: "Undo" })).toHaveAttribute("aria-disabled", "true");

  // The page has the chosen theme before the app starts.
  await page.route("**/*.js", (route) => route.abort());
  await page.reload();
  expect(await background()).toBe(dark);
  await page.unroute("**/*.js");

  // Phones have the button in the menu.
  await page.setViewportSize({ width: 360, height: 640 });
  await page.reload();
  await page.getByRole("button", { name: "Stage settings" }).click();
  await page.getByRole("button", { name: "Light mode" }).click();
  expect(await background()).toBe(light);
  await page.emulateMedia({ colorScheme: "dark" });
  await page.reload();
  expect(await background()).toBe(light);
});

test("leaves room for the plot's name in a narrow window", async ({ page }) => {
  for (const width of [725, 920, 921, 1001]) {
    await page.setViewportSize({ width, height: 800 });
    expect((await page.getByLabel("Plot name").boundingBox())!.width, `${width} wide`).toBeGreaterThan(150);
  }
});

test("has no sideways scrolling on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.reload();
  const getOverflow = () =>
    page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(await getOverflow()).toBe(0);
  await clickStage(page, 170, 80);
  await expect(labelField(page)).toBeVisible();
  expect(await getOverflow()).toBe(0);
});

test("shows a message when the export fails", async ({ page }) => {
  await page.evaluate(() => {
    HTMLCanvasElement.prototype.toBlob = (callback) => callback(null);
  });
  await page.getByRole("button", { name: "Download" }).click();
  await page.getByRole("button", { name: "PNG" }).click();
  await expect(page.getByRole("alert")).toBeVisible();
});

test("filters equipment by category and search", async ({ page }) => {
  const panel = page.locator("#equipment-panel");
  const search = page.getByRole("searchbox", { name: "Search equipment" });
  const cards = panel.locator(".equipment-buttons button");
  const all = await cards.count();

  await panel.getByRole("button", { name: "Amps" }).click();
  await expect(cards).toHaveText(["Guitar amp", "Guitar amp stack", "Bass amp"]);

  await search.fill("wedge");
  await expect(cards).toHaveText(["Floor monitor"]);
  await expect(panel.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");

  await search.fill("tuba");
  await expect(panel.getByText("No matching equipment.")).toBeVisible();
  await search.fill("");
  await expect(cards).toHaveCount(all);
});

test("has readable names on every colour of tape", async ({ page }) => {
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator("html")).toHaveAttribute("data-theme", colorScheme);
    for (const panel of ["Equipment", "People"]) {
      await page.getByRole("button", { name: panel, exact: true }).click();
      const contrasts = await page.locator(".category-list button:visible, .equipment-name:visible").evaluateAll((names) => {
        const getLuminance = (color: string) => {
          const [r, g, b] = color.match(/[\d.]+/g)!.map((value) => {
            const part = Number(value) / 255;
            return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        return names.map((name) => {
          const text = getLuminance(getComputedStyle(name).color);
          const tape = getLuminance(getComputedStyle(name, "::before").backgroundColor);
          return (Math.max(text, tape) + 0.05) / (Math.min(text, tape) + 0.05);
        });
      });
      expect(contrasts.length).toBeGreaterThan(6);
      expect(Math.min(...contrasts), `${panel}, ${colorScheme}`).toBeGreaterThanOrEqual(4.5);
    }
  }
});

test("fits every category name on its tape", async ({ page }) => {
  // Letters are wider on some devices.
  await page.addStyleTag({ content: "* { font-family: Verdana, 'DejaVu Sans', sans-serif !important; }" });
  const tooWide = await page.locator(".category-list button").evaluateAll((tags) =>
    tags
      .filter((tag) => {
        const text = document.createRange();
        text.selectNodeContents(tag);
        return text.getBoundingClientRect().width > tag.clientWidth - 8;
      })
      .map((tag) => tag.textContent),
  );
  expect(tooWide).toEqual([]);
});

test("keeps people apart from the equipment, but finds them with a search", async ({ page }) => {
  await expect(page.getByRole("group", { name: "Categories" }).getByRole("button", { name: "People" })).toHaveCount(0);
  await expect(card(page, "Singer")).toHaveCount(0);

  await page.getByRole("searchbox", { name: "Search equipment" }).fill("singer");
  await expect(page.getByRole("heading", { name: "People" })).toBeVisible();
  await card(page, "Singer").click();
  await expect(labelField(page)).toHaveValue("Singer");
});

test("adds different people, until one is chosen", async ({ page }) => {
  await showPeople(page);
  const faces = page.getByRole("group", { name: "Who is it?" }).getByRole("button");
  const who = page.locator(".character-button");
  await expect(faces).toHaveCount(6);
  await expect(faces.nth(0)).toHaveAttribute("aria-pressed", "true");
  await card(page, "Singer").click();
  await expect(who).toHaveAccessibleName("Character: Long hair, red shirt");
  await expect(faces.nth(1)).toHaveAttribute("aria-pressed", "true");
  await dragFromPanel(page, "Bassist", 700, 300);
  await expect(who).toHaveAccessibleName("Character: Braids and headband, purple shirt");

  await faces.nth(4).click();
  for (const role of ["Drummer", "Musician"]) {
    await card(page, role).click();
    await expect(labelField(page)).toHaveValue(role);
    await expect(who).toHaveAccessibleName("Character: Curls, yellow shirt");
    await expect(faces.nth(4)).toHaveAttribute("aria-pressed", "true");
  }
  await expect(items(page)).toHaveCount(sampleSize + 4);
});

test("fits the names of the panels on every screen", async ({ page }) => {
  for (const [width, height] of [[1280, 800], [725, 800], [407, 780], [360, 640], [320, 568], [810, 273], [640, 320]]) {
    await page.setViewportSize({ width, height });
    await page.reload();
    // Letters are wider on some devices.
    await page.addStyleTag({ content: "* { font-family: Verdana, 'DejaVu Sans', sans-serif !important; }" });
    const getCutOff = () =>
      page.locator(".phone-actions, .phone-dock, .panel-tabs, .phone-actions button, .panel-tabs button").evaluateAll((parts) =>
        parts
          .filter((part) => part.scrollWidth > part.clientWidth + 1 || part.scrollHeight > part.clientHeight + 1)
          .map((part) => part.textContent),
      );
    expect(await getCutOff(), `${width} x ${height}`).toEqual([]);
    await showPeople(page);
    await expect(card(page, "Musician")).toBeVisible();
    expect(await getCutOff(), `${width} x ${height} with the people`).toEqual([]);
  }
});

test("leaves the stage alone while typing in the search", async ({ page }) => {
  const search = page.getByRole("searchbox", { name: "Search equipment" });
  await card(page, "Vocal mic").click();
  await search.fill("am");
  await search.press("Backspace");
  await search.press("ControlOrMeta+z");
  await expect(items(page)).toHaveCount(sampleSize + 1);
});

test("keeps equipment and long labels inside the stage at every corner", async ({ page }) => {
  const stage = page.locator(".stage-canvas > rect");

  for (const name of ["Drum kit", "Vocal mic", "Floor monitor", "Stage keyboard", "P-style bass", "Bassist", "Drummer", "Grand piano"]) {
    if (name === "Bassist") await showPeople(page);
    if (name === "Grand piano") await page.getByRole("button", { name: "Equipment", exact: true }).click();
    for (const [x, y] of [
      [5, 5],
      [795, 495],
    ]) {
      await dragFromPanel(page, name, x, y);
      await labelField(page).fill("W".repeat(40));
      const edge = (await stage.boundingBox())!;
      const added = items(page).last();

      for (const part of [added.locator("rect").first(), added.locator("> text")]) {
        const box = (await part.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(edge.x - 1);
        expect(box.y).toBeGreaterThanOrEqual(edge.y - 1);
        expect(box.x + box.width).toBeLessThanOrEqual(edge.x + edge.width + 1);
        expect(box.y + box.height).toBeLessThanOrEqual(edge.y + edge.height + 1);
      }
    }
  }
});

test("ignores shortcuts during a drag", async ({ page }) => {
  await clickStage(page, 170, 80);
  const start = await stagePoint(page, 170, 80);
  const end = await stagePoint(page, 280, 250);
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(end.x, end.y, { steps: 5 });
  await expect(page.locator(".drag-preview")).toBeVisible();
  await page.keyboard.press("Delete");
  await page.keyboard.press("ControlOrMeta+z");
  await page.mouse.up();
  await expect(items(page)).toHaveCount(sampleSize);

  await page.keyboard.press("ControlOrMeta+Backspace");
  await expect(items(page)).toHaveCount(sampleSize);
});

test("keeps the stage in place when the bar above it changes", async ({ page }) => {
  // Some systems have wider letters.
  await page.addStyleTag({ content: ".selection-bar { letter-spacing: 1px }" });
  const getStage = () => page.locator(".stage-canvas").boundingBox();
  const before = await getStage();

  await item(page, "Guitarist").press("Enter");
  await expect(page.getByRole("button", { name: /^Character/ })).toBeVisible();
  expect(await getStage()).toEqual(before);

  await item(page, "Guitar amp").press("Shift+Enter");
  await expect(page.getByText("2 selected")).toBeVisible();
  expect(await getStage()).toEqual(before);
});

test("undoes moving, removing and clearing", async ({ page }) => {
  const undo = page.getByRole("button", { name: "Undo" });
  const amp = item(page, "Guitar amp").locator("> text");
  // Whole pixels, because the browser's own numbers can differ after many decimals.
  const getBox = async () => {
    const { x, y, width, height } = (await amp.boundingBox())!;
    return [x, y, width, height].map(Math.round);
  };
  const before = await getBox();

  await drag(page, await stagePoint(page, 170, 80), await stagePoint(page, 280, 250));
  await expect.poll(getBox).not.toEqual(before);
  await undo.click();
  await expect.poll(getBox).toEqual(before);

  await drag(page, await stagePoint(page, 170, 80), await stagePoint(page, 300, 550));
  await expect(items(page)).toHaveCount(sampleSize - 1);

  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Clear stage" }).click();
  await expect(items(page)).toHaveCount(sampleSize - 1);
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Clear stage" }).click();
  await expect(items(page)).toHaveCount(0);

  await undo.click();
  await expect(items(page)).toHaveCount(sampleSize - 1);
  await undo.click();
  await expect(items(page)).toHaveCount(sampleSize);

  // Ctrl+Y, and Ctrl+Shift+Z on a Greek keyboard.
  await page.keyboard.press("Control+y");
  await expect(items(page)).toHaveCount(sampleSize - 1);
  await page.evaluate(() =>
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Ζ", code: "KeyZ", ctrlKey: true, shiftKey: true }),
    ),
  );
  await expect(items(page)).toHaveCount(0);
});

test("converts a stage saved by the previous version", async ({ page }) => {
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem(
      "stage-plot-builder:items:v1",
      '[{"id":"a","kind":"amp","x":300,"y":180,"label":"Old amp"}]',
    );
  });
  await page.reload();
  await expect(item(page, "Old amp")).toHaveCount(1);
  await expect(items(page)).toHaveCount(1);
  await page.reload();
  await expect(item(page, "Old amp")).toHaveCount(1);
});

test("rotates with buttons and keys, and remembers it", async ({ page }) => {
  const art = item(page, "Guitar amp").locator("> g");
  await clickStage(page, 170, 80);

  await page.getByRole("button", { name: "Rotate right" }).click();
  await page.keyboard.press("r");
  await expect(art).toHaveAttribute("transform", /rotate\(30\)/);
  await page.keyboard.press("Shift+R");
  await page.getByRole("button", { name: "Rotate left" }).click();
  await page.getByRole("button", { name: "Rotate left" }).click();
  await expect(art).toHaveAttribute("transform", /rotate\(345\)/);

  await page.reload();
  await expect(art).toHaveAttribute("transform", /rotate\(345\)/);

  // A turned item keeps its angle while it is dragged.
  const start = await stagePoint(page, 170, 80);
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(start.x + 80, start.y + 80, { steps: 3 });
  await expect(page.locator(".drag-preview > g")).toHaveAttribute("transform", "rotate(345)");
  await page.mouse.up();
  await expect(art).toHaveAttribute("transform", /rotate\(345\)/);
});

test("moves with the arrow keys, and undoes a held key as one step", async ({ page }) => {
  const art = item(page, "Guitar amp").locator("> g");
  await clickStage(page, 170, 80);

  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Shift+ArrowDown");
  await expect(art).toHaveAttribute("transform", /translate\(175 130\)/);

  for (let i = 0; i < 4; i++) await page.keyboard.down("ArrowLeft");
  await page.keyboard.up("ArrowLeft");
  await expect(art).toHaveAttribute("transform", /translate\(155 130\)/);
  await page.keyboard.press("ControlOrMeta+z");
  await expect(art).toHaveAttribute("transform", /translate\(175 130\)/);
  await page.keyboard.press("ControlOrMeta+z");
  await expect(art).toHaveAttribute("transform", /translate\(175 80\)/);

  // In the label field these keys edit the text.
  await placeCursorAtEnd(page);
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("r");
  await expect(labelField(page)).toHaveValue("Guitar amrp");
  await expect(item(page, "Guitar amrp").locator("> g")).toHaveAttribute(
    "transform",
    "translate(175 80) rotate(0)",
  );
});

test("duplicates the selected item, and selects the copy", async ({ page }) => {
  await clickStage(page, 170, 80);
  await page.getByRole("button", { name: "Duplicate" }).click();
  await expect(item(page, "Guitar amp")).toHaveCount(2);
  await labelField(page).fill("Second amp");
  await expect(item(page, "Guitar amp")).toHaveCount(1);

  await clickStage(page, 170, 80);
  await page.keyboard.press("ControlOrMeta+d");
  await expect(items(page)).toHaveCount(sampleSize + 2);
});

test("hides and shows a label", async ({ page }) => {
  await clickStage(page, 170, 80);
  await page.getByRole("button", { name: "Hide label" }).click();
  await expect(item(page, "Guitar amp")).toHaveCount(0);
  await expect(items(page)).toHaveCount(sampleSize);
  await page.getByRole("button", { name: "Show label" }).click();
  await expect(item(page, "Guitar amp")).toHaveCount(1);
});

test("changes which overlapping item is on top", async ({ page }) => {
  await showPeople(page);
  await dragFromPanel(page, "Drummer", 400, 60);
  await expect(labelField(page)).toHaveValue("Drummer");
  await page.getByRole("button", { name: "Send to back" }).click();
  await expect(items(page).first()).toContainText("Drummer");
  await clickStage(page, 400, 60);
  await expect(labelField(page)).toHaveValue("Drum kit");

  await page.getByRole("button", { name: "Send to back" }).click();
  await clickStage(page, 400, 60);
  await expect(labelField(page)).toHaveValue("Drummer");

  // An item on its own has nothing to move in front of.
  await clickStage(page, 640, 80);
  for (const name of ["Bring to front", "Send to back"]) {
    await expect(page.getByRole("button", { name })).toHaveAttribute("aria-disabled", "true");
  }
});

async function dragTurnHandle(page: Page, x: number, y: number) {
  const box = (await page.locator(".rotate-handle").boundingBox())!;
  const start = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  await drag(page, start, await stagePoint(page, x, y));
}

test("turns with the handle, in one undo step", async ({ page }) => {
  const art = item(page, "Drum kit").locator("> g");
  await drag(page, await stagePoint(page, 400, 90), await stagePoint(page, 400, 250));

  await dragTurnHandle(page, 550, 250);
  await expect(art).toHaveAttribute("transform", /^translate\(400 \S+\) rotate\(90\)$/);
  await page.keyboard.press("ControlOrMeta+z");
  await expect(art).toHaveAttribute("transform", "translate(400 250) rotate(0)");
});

test("can drag again after a key ended a drag", async ({ page }) => {
  const art = item(page, "Drum kit").locator("> g");
  await clickStage(page, 400, 90);
  const handle = (await page.locator(".rotate-handle").boundingBox())!;
  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2);
  await page.mouse.down();
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await drag(page, await stagePoint(page, 400, 90), await stagePoint(page, 400, 250));
  await dragTurnHandle(page, 550, 250);
  await expect(art).toHaveAttribute("transform", /rotate\(90\)/);

  // Deleting an item while it is pressed.
  await card(page, "Cajón").click();
  const box = (await item(page, "Cajón").locator("> g").boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.keyboard.press("Delete");
  await page.mouse.up();
  await expect(items(page)).toHaveCount(sampleSize);
  await drag(page, await stagePoint(page, 400, 250), await stagePoint(page, 300, 250));
  await expect(art).toHaveAttribute("transform", /^translate\(300 /);
});

test("snaps to the grid until it is turned off", async ({ page }) => {
  const mic = item(page, "Vocal mic").locator("> g");
  const grid = page.getByRole("button", { name: "Grid" });
  await dragFromPanel(page, "Vocal mic", 507, 261);
  await expect(mic).toHaveAttribute("transform", /translate\(500 250\)/);

  await grid.click();
  await expect(grid).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".stage-grid")).toHaveCount(0);
  await drag(page, await stagePoint(page, 500, 250), await stagePoint(page, 509, 292));
  await expect(mic).not.toHaveAttribute("transform", /translate\(500 /);
  await expect(mic).toHaveAttribute("transform", /translate\(50[89]/);

  await page.reload();
  await expect(grid).toHaveAttribute("aria-pressed", "false");
});

test("changes the stage size, and exports it", async ({ page }) => {
  await page.getByLabel("Stage width").selectOption("12 m");
  await page.getByLabel("Stage depth").selectOption("6 m");
  await expect(page.locator(".stage-caption").last()).toHaveText("12 × 6 m");
  // The layout stays in the middle.
  await expect(item(page, "Drum kit").locator("> g")).toHaveAttribute(
    "transform",
    /translate\(600 140\)/,
  );

  await showChannels(page);
  await page.getByLabel("Include in downloads").uncheck();
  const image = await exportPng(page);
  expect(image.readUInt32BE(16)).toBe(2400);
  expect(image.readUInt32BE(20)).toBe(1333);

  await page.reload();
  await expect(page.getByLabel("Stage width")).toHaveValue("1200");
  await page.getByLabel("Stage width").selectOption("3 m");
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByLabel("Stage width")).toHaveValue("1200");
});

test("adds an audience on more sides, also in the image", async ({ page }) => {
  const captions = page.locator(".stage-caption", { hasText: "Audience" });
  const left = page.getByRole("button", { name: "Audience on the left" });
  await expect(captions).toHaveCount(1);
  await showChannels(page);
  await page.getByLabel("Include in downloads").uncheck();
  const front = await exportPng(page);

  await left.click();
  await page.getByRole("button", { name: "Audience at the back" }).click();
  await expect(captions).toHaveCount(3);
  await expect(left).toHaveAttribute("aria-pressed", "true");
  const more = await exportPng(page);
  expect(more.readUInt32BE(20)).toBeGreaterThan(front.readUInt32BE(20));

  await page.keyboard.press("ControlOrMeta+z");
  await expect(captions).toHaveCount(2);
  await page.reload();
  await expect(captions).toHaveCount(2);
  await left.click();
  await expect(captions).toHaveCount(1);
});

test("changes the character of a musician", async ({ page }) => {
  const menu = page.getByRole("button", { name: /^Character/ });
  const option = (name: string) =>
    page.getByRole("group", { name: "Characters" }).getByRole("button", { name });
  await clickStage(page, 170, 80);
  await expect(labelField(page)).toHaveValue("Guitar amp");
  await expect(menu).toHaveCount(0);

  // The sample is from before there were characters.
  await clickStage(page, 170, 220);
  const art = item(page, "Guitarist").locator("> g");
  const before = await art.innerHTML();
  await menu.click();
  await option("Braids and headband, purple shirt").click();
  await expect(option("Braids and headband, purple shirt")).toBeHidden();
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAccessibleName("Character: Braids and headband, purple shirt");
  expect(await art.innerHTML()).not.toBe(before);

  // Escape closes the menu, and keeps the item selected.
  await menu.click();
  await expect(option("Braids and headband, purple shirt")).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(option("Braids and headband, purple shirt")).toBeHidden();
  await expect(labelField(page)).toHaveValue("Guitarist");

  await page.reload();
  await clickStage(page, 170, 220);
  await expect(menu).toHaveAccessibleName("Character: Braids and headband, purple shirt");
});

test("adds a custom item with its own name and size", async ({ page }) => {
  await page.getByRole("button", { name: "More", exact: true }).click();
  await card(page, "Custom item").click();
  await labelField(page).fill("Drum riser");
  const riser = item(page, "Drum riser").locator("> g");
  const width = page.getByLabel("Width in metres");
  const before = (await riser.boundingBox())!;

  await width.fill("2,5");
  await width.press("Enter");
  await expect(width).toHaveValue("2.5");
  const after = (await riser.boundingBox())!;
  expect(after.width / before.width).toBeGreaterThan(2.3);
  expect(after.height / before.height).toBeCloseTo(1, 1);

  // Undo takes back what was typed, and not the last change.
  await width.fill("7");
  await width.press("ControlOrMeta+z");
  await expect(width).toHaveValue("2.5");

  await width.fill("wide");
  await width.press("Enter");
  await expect(width).toHaveValue("2.5");
  await page.reload();
  await item(page, "Drum riser").press("Enter");
  await expect(width).toHaveValue("2.5");
  await width.fill("3");
  await width.press("Enter");
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(width).toHaveValue("2.5");
});

const selected = (page: Page) => page.locator('.stage-item[aria-pressed="true"]');

test("moves several items together", async ({ page }) => {
  const amp = item(page, "Guitar amp").locator("> g");
  const player = item(page, "Guitarist").locator("> g");
  await clickStage(page, 170, 80);
  await page.keyboard.down("Shift");
  await clickStage(page, 170, 220);
  await clickStage(page, 400, 90);
  await clickStage(page, 400, 90);
  // Beside the items, which keeps the selection.
  await clickStage(page, 60, 300);
  await page.keyboard.up("Shift");
  await expect(selected(page)).toHaveCount(2);
  await expect(page.getByText("2 selected")).toBeVisible();
  await expect(page.locator(".rotate-handle")).toHaveCount(1);

  await drag(page, await stagePoint(page, 170, 80), await stagePoint(page, 270, 80));
  const [ampX, playerX] = await Promise.all(
    [amp, player].map(async (art) =>
      Number(/translate\((\S+)/.exec((await art.getAttribute("transform"))!)![1]),
    ),
  );
  expect(ampX).toBeGreaterThan(240);
  expect(playerX).toBe(ampX);
  await page.keyboard.press("ArrowRight");
  await expect(player).toHaveAttribute("transform", new RegExp(`translate\\(${playerX + 5} `));
  await page.keyboard.press("ControlOrMeta+z");
  await page.keyboard.press("ControlOrMeta+z");
  await expect(amp).toHaveAttribute("transform", "translate(170 80) rotate(0)");
  await expect(player).toHaveAttribute("transform", "translate(170 220) rotate(0)");

  await page.getByRole("button", { name: "Duplicate" }).click();
  await expect(items(page)).toHaveCount(sampleSize + 2);
  await expect(selected(page)).toHaveCount(2);
  await page.getByRole("button", { name: "Delete" }).click();
  await expect(items(page)).toHaveCount(sampleSize);
  await expect(selected(page)).toHaveCount(0);
});

test("turns several items together", async ({ page }) => {
  const drums = item(page, "Drum kit").locator("> g");
  await clickStage(page, 400, 90);
  await item(page, "Lead vocal").press("Shift+Enter");
  await expect(selected(page)).toHaveCount(2);
  for (let turn = 0; turn < 6; turn++) await page.keyboard.press("r");
  await expect(drums).toHaveAttribute("transform", /rotate\(90\)/);
  await expect(item(page, "Lead vocal").locator("> g")).toHaveAttribute("transform", /rotate\(90\)/);
  await page.getByRole("button", { name: "Rotate left" }).click();
  await expect(drums).toHaveAttribute("transform", /rotate\(75\)/);
});

test("turns several items with one handle, in one undo step", async ({ page }) => {
  const arts = ["Drum kit", "Lead vocal"].map((name) => item(page, name).locator("> g"));
  await clickStage(page, 400, 90);
  await item(page, "Lead vocal").press("Shift+Enter");
  await expect(selected(page)).toHaveCount(2);

  // They turn around 400, 207.5. So close to the top, the handle is below them.
  await dragTurnHandle(page, 200, 207.5);
  for (const art of arts) await expect(art).toHaveAttribute("transform", /rotate\(90\)/);
  await expect(arts[0]).toHaveAttribute("transform", /translate\(517\.5 207\.5\)/);
  await expect(selected(page)).toHaveCount(2);

  await page.getByRole("button", { name: "Undo" }).click();
  await expect(arts[0]).toHaveAttribute("transform", "translate(400 90) rotate(0)");
  await expect(arts[1]).toHaveAttribute("transform", "translate(400 325) rotate(0)");
});

test("moves several items by the space between them, and deselects with a click", async ({ page }) => {
  const arts = ["Guitar amp", "Bass amp"].map((name) => item(page, name).locator("> g"));
  const select = async () => {
    await item(page, "Guitar amp").press("Enter");
    await item(page, "Bass amp").press("Shift+Enter");
    await expect(selected(page)).toHaveCount(2);
  };
  await select();
  await drag(page, await stagePoint(page, 270, 80), await stagePoint(page, 270, 180));
  await expect(arts[0]).toHaveAttribute("transform", /translate\(175 175\)/);
  await expect(arts[1]).toHaveAttribute("transform", /translate\(645 175\)/);
  await expect(selected(page)).toHaveCount(2);

  // They stop at the edge while the pointer goes on, and stay selected.
  await drag(page, await stagePoint(page, 270, 180), await stagePoint(page, 20, 180));
  await expect(arts[0]).not.toHaveAttribute("transform", /translate\(175/);
  await expect(selected(page)).toHaveCount(2);

  // An item inside the frame that isn't selected still works on its own.
  await item(page, "Drum kit").press("Enter");
  await expect(labelField(page)).toHaveValue("Drum kit");

  // A click deselects inside the frame, and outside it.
  await select();
  const amp = (await item(page, "Guitar amp").locator("> g").boundingBox())!;
  await page.mouse.click(amp.x + amp.width + 12, amp.y + amp.height / 2);
  await expect(selected(page)).toHaveCount(0);
  await select();
  await clickStage(page, 60, 400);
  await expect(selected(page)).toHaveCount(0);

  // It also ends selecting without a keyboard, but not before an item is selected.
  const several = page.getByRole("button", { name: "Select several" });
  await several.click();
  await clickStage(page, 60, 400);
  await expect(several).toHaveAttribute("aria-pressed", "true");
  await item(page, "Drum kit").press("Enter");
  await expect(selected(page)).toHaveCount(1);
  await clickStage(page, 60, 400);
  await expect(selected(page)).toHaveCount(0);
  await expect(several).toHaveAttribute("aria-pressed", "false");
});

test("keeps the frame around several items turned", async ({ page }) => {
  const frame = page.locator(".selection-frame").last();
  const drums = item(page, "Drum kit").locator("> g");
  await clickStage(page, 400, 90);
  await item(page, "Lead vocal").press("Shift+Enter");
  await expect(frame).toHaveAttribute("transform", /rotate\(0\)/);

  // Just as after turning them, it stays turned when they are moved and turned again.
  await page.keyboard.press("r");
  await expect(frame).toHaveAttribute("transform", /rotate\(15\)/);
  await drag(page, await stagePoint(page, 430, 94), await stagePoint(page, 480, 144));
  await expect(drums).not.toHaveAttribute("transform", /translate\(430/);
  await expect(frame).toHaveAttribute("transform", /rotate\(15\)/);

  const [, x, y] = /translate\((\S+) (\S+)\)/.exec((await frame.getAttribute("transform"))!)!;
  const handle = (await page.locator(".rotate-handle").boundingBox())!;
  const middle = await stagePoint(page, Number(x), Number(y));
  const from = { x: handle.x + handle.width / 2, y: handle.y + handle.height / 2 };
  // A quarter turn to the right.
  await drag(page, from, { x: middle.x - (from.y - middle.y), y: middle.y + (from.x - middle.x) });
  await expect(drums).toHaveAttribute("transform", /rotate\(105\)/);
  await expect(frame).toHaveAttribute("transform", /rotate\(105\)/);
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(frame).toHaveAttribute("transform", /rotate\(15\)/);
});

test("clears a template's name with the stage, but not a typed one", async ({ page }) => {
  page.on("dialog", (dialog) => dialog.accept());
  const name = page.getByLabel("Plot name");
  const clear = page.getByRole("button", { name: "Clear stage" });
  await name.fill("Summer tour");
  await clear.click();
  await expect(name).toHaveValue("Summer tour");

  await name.fill("");
  await page.getByRole("button", { name: "Choose a template" }).click();
  await page.getByRole("button", { name: /^Jazz trio/ }).click();
  await expect(name).toHaveValue("Jazz trio");
  await clear.click();
  await expect(name).toHaveValue("");
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(name).toHaveValue("Jazz trio");
});

test("selects items by drawing a box around them", async ({ page }) => {
  const box = async (fromX: number, fromY: number, toX: number, toY: number) =>
    drag(page, await stagePoint(page, fromX, fromY), await stagePoint(page, toX, toY));

  await box(60, 400, 760, 440);
  await expect(selected(page)).toHaveCount(3);
  await expect(page.locator(".selection-box")).toHaveCount(0);

  // Shift adds to them, and a plain drag starts again.
  await page.keyboard.down("Shift");
  await box(560, 20, 780, 100);
  await page.keyboard.up("Shift");
  await expect(selected(page)).toHaveCount(4);
  await clickStage(page, 760, 250);
  await expect(selected(page)).toHaveCount(0);
  await box(560, 20, 780, 100);
  await expect(selected(page)).toHaveCount(1);
  await expect(labelField(page)).toHaveValue("Bass amp");

  // A box around nothing deselects.
  await box(500, 220, 600, 280);
  await expect(selected(page)).toHaveCount(0);
});

test("adds items to a selection by drawing a box with Shift", async ({ page }) => {
  await page.keyboard.down("Shift");
  await drag(page, await stagePoint(page, 60, 400), await stagePoint(page, 760, 440));
  await page.keyboard.up("Shift");
  await expect(selected(page)).toHaveCount(3);
  await expect(page.locator(".selection-box")).toHaveCount(0);
  await page.keyboard.press("Delete");
  await expect(items(page)).toHaveCount(sampleSize - 3);

  // Without a mouse.
  await item(page, "Guitar amp").press("Enter");
  await item(page, "Bass amp").press("Shift+Enter");
  await expect(selected(page)).toHaveCount(2);
  await page.keyboard.press("Escape");
  await expect(selected(page)).toHaveCount(0);
});

test("names the plot, and adds the name to the image", async ({ page }) => {
  const name = page.getByLabel("Plot name");
  const unnamed = await exportPng(page);
  await name.fill("Summer tour");
  const named = await exportPng(page, "Summer tour.png");
  expect(named.readUInt32BE(16)).toBe(2400);
  expect(named.readUInt32BE(20)).toBeGreaterThan(unnamed.readUInt32BE(20));

  await page.reload();
  await expect(name).toHaveValue("Summer tour");
  await name.pressSequentially("!");
  await page.keyboard.press("ControlOrMeta+z");
  await expect(name).toHaveValue("Summer tour");
});

test("finishes a name with Enter", async ({ page }) => {
  const name = page.getByLabel("Plot name");
  await name.fill("Summer tour");
  await name.press("Enter");
  await expect(name).not.toBeFocused();
  await expect(name).toHaveValue("Summer tour");

  await clickStage(page, 400, 90);
  await labelField(page).fill("Percussion");
  await labelField(page).press("Enter");
  await expect(labelField(page)).not.toBeFocused();
  await expect(item(page, "Percussion")).toHaveCount(1);
});

test("edits an item using only the keyboard", async ({ page, browserName }) => {
  await page.getByRole("button", { name: "Audience on the right" }).focus();
  // On a Mac, Safari skips some controls with Tab unless Option is held.
  const needsOption = browserName === "webkit" && process.platform === "darwin";
  await page.keyboard.press(needsOption ? "Alt+Tab" : "Tab");
  const drumKit = page.getByRole("button", { name: "Drum kit", exact: true }).last();
  await expect(drumKit).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(drumKit).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("r");
  await expect(page.locator("main").getByRole("status")).toHaveText(
    "Drum kit: 4.05 m from the left, 0.9 m from the back, turned 15°",
  );

  await page.keyboard.press("Escape");
  await expect(drumKit).toHaveAttribute("aria-pressed", "false");
  await page.keyboard.press("Space");
  await page.keyboard.press("Delete");
  await expect(items(page)).toHaveCount(sampleSize - 1);
  await expect(page.locator(".stage-canvas")).toBeFocused();
  await expect(page.getByRole("button", { name: "Lead vocal, Vocal mic" })).toHaveCount(1);
});

test("lists the channels of the equipment on the stage", async ({ page }) => {
  await showChannels(page);
  const sample = await channelNames(page);
  expect(sample).toHaveLength(12);
  expect(sample[0]).toBe("Kick");
  expect(sample.at(-1)).toBe("Lead vocal");

  // Using a channel selects its item, and the name follows the item's label.
  await page.getByLabel("Channel 10 notes").fill("Own mic");
  await expect(labelField(page)).toHaveValue("Guitar amp");
  await labelField(page).fill("Anna's amp");
  await expect(page.getByLabel("Channel 10 name")).toHaveValue("Anna's amp");

  await clickStage(page, 400, 90);
  await page.keyboard.press("Delete");
  await expect.poll(() => channelNames(page)).toHaveLength(4);
  await expect(page.getByLabel("Channel 2 notes")).toHaveValue("Own mic");
  await page.keyboard.press("ControlOrMeta+z");
  await expect.poll(() => channelNames(page)).toHaveLength(12);
});

test("edits the channel list, and remembers it", async ({ page }) => {
  await showChannels(page);
  await page.getByRole("button", { name: "Add channel" }).click();
  await expect(page.getByLabel("Channel 13 name")).toBeFocused();
  await page.keyboard.type("Click track");
  await page.getByLabel("Channel 13 mic or DI").fill("Line");

  // Moving with the keyboard keeps the focus on the same channel.
  const handle = page.getByRole("button", { name: /^Move channel \d+, Click track/ });
  await handle.focus();
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowUp");
  await expect(handle).toBeFocused();
  await expect(page.getByLabel("Channel 11 name")).toHaveValue("Click track");

  // Keys pressed here don't change the item that is selected on the stage.
  await page.getByRole("button", { name: "Remove channel 1, Kick" }).click();
  await page.keyboard.press("Delete");
  await expect(items(page)).toHaveCount(sampleSize);

  const from = (await page.getByRole("button", { name: /^Move channel 1,/ }).boundingBox())!;
  const to = (await page.getByRole("button", { name: /^Move channel 3,/ }).boundingBox())!;
  await drag(page, { x: from.x + 9, y: from.y + 20 }, { x: to.x + 9, y: to.y + to.height - 4 });
  const expected = ["Hi-hat", "Tom 1", "Snare", "Tom 2"];
  await expect.poll(async () => (await channelNames(page)).slice(0, 4)).toEqual(expected);

  await page.reload();
  await showChannels(page);
  await expect.poll(async () => (await channelNames(page)).slice(0, 4)).toEqual(expected);
  await expect(page.getByLabel("Channel 10 mic or DI")).toHaveValue("Line");
});

test("adds the channel list to the image", async ({ page }) => {
  const listed = await exportPng(page);
  expect(listed.readUInt32BE(16)).toBe(2400);
  expect(listed.readUInt32BE(20)).toBeGreaterThan(1900);

  await showChannels(page);
  await page.getByLabel("Channel 1 notes").fill("Hole in the front skin");
  expect((await exportPng(page)).readUInt32BE(20)).toBeGreaterThan(listed.readUInt32BE(20));
});

test("downloads a PDF on A4 paper", async ({ page }) => {
  await page.getByLabel("Plot name").fill("Summer tour");
  expect(await getPdfPages(page, "Summer tour.pdf")).toEqual(["210 × 297"]);

  // A long channel list goes on pages of its own.
  await clickStage(page, 400, 90);
  for (let copies = 0; copies < 9; copies++) {
    await page.getByRole("button", { name: "Duplicate" }).click();
  }
  await showChannels(page);
  await expect.poll(() => channelNames(page)).toHaveLength(84);
  expect(await getPdfPages(page, "Summer tour.pdf")).toEqual(["297 × 210", "210 × 297", "210 × 297"]);

  await page.getByLabel("Include in downloads").uncheck();
  expect(await getPdfPages(page, "Summer tour.pdf")).toEqual(["297 × 210"]);
});

test("closes the download menu without changing the stage", async ({ page }) => {
  const button = page.getByRole("button", { name: "Download" });
  const pdf = page.getByRole("button", { name: "PDF" });
  await clickStage(page, 170, 80);
  await button.click();
  const menu = (await page.locator(".download-formats").boundingBox())!;
  const option = (await pdf.boundingBox())!;
  expect(option.x + option.width).toBeLessThanOrEqual(menu.x + menu.width);
  await pdf.focus();
  await page.keyboard.press("Delete");
  await page.keyboard.press("Escape");
  await expect(pdf).toBeHidden();
  await expect(button).toBeFocused();
  await expect(labelField(page)).toHaveValue("Guitar amp");

  await button.click();
  await clickStage(page, 640, 80);
  await expect(pdf).toBeHidden();
  await expect(items(page)).toHaveCount(sampleSize);
});

test("keeps several plots", async ({ page }) => {
  const name = page.getByLabel("Plot name");
  const plots = page.getByRole("dialog", { name: "My plots" });
  const showPlots = () => page.getByRole("button", { name: "My plots" }).click();
  await name.fill("Club night");

  await showPlots();
  await plots.getByRole("button", { name: "Empty stage" }).click();
  await expect(plots).toBeHidden();
  await expect(items(page)).toHaveCount(0);
  await expect(name).toHaveValue("");
  await expect(page.getByRole("button", { name: "Undo" })).toBeDisabled();
  await name.fill("Festival");
  await card(page, "Cajón").click();

  // Keys pressed in the window don't change the stage behind it.
  await showPlots();
  await page.keyboard.press("Delete");
  await page.keyboard.press("ControlOrMeta+z");
  await expect(items(page)).toHaveCount(1);
  await plots.getByRole("button", { name: "Copy Club night" }).click();
  await plots.getByLabel("Name of Club night (copy)").fill("Theatre");
  await plots.getByLabel("Name of Festival").fill("Big festival");
  await plots.getByRole("button", { name: "Open Theatre" }).click();
  await expect(items(page)).toHaveCount(sampleSize);
  await expect(name).toHaveValue("Theatre");

  await page.reload();
  await expect(name).toHaveValue("Theatre");
  await showPlots();
  await expect(plots.locator(".plot-open")).toHaveCount(3);
  await expect(plots.locator(".current")).toContainText("8 × 5 m · 9 items · 12 channels");
  page.once("dialog", (dialog) => dialog.dismiss());
  await plots.getByRole("button", { name: "Delete Theatre" }).click();
  await expect(plots.locator(".plot-open")).toHaveCount(3);

  // Deleting the open plot opens another one.
  for (const plot of ["Theatre", "Club night"]) {
    page.once("dialog", (dialog) => dialog.accept());
    await plots.getByRole("button", { name: `Delete ${plot}`, exact: true }).click();
  }
  await expect(plots.locator(".plot-open")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(plots).toBeHidden();
  await expect(name).toHaveValue("Big festival");
  await expect(items(page)).toHaveCount(1);
});

test("shows edits from another tab instead of overwriting them", async ({ page, context }) => {
  const name = page.getByLabel("Plot name");
  await name.fill("First tab");
  const otherTab = await context.newPage();
  await otherTab.goto("/");
  await expect(otherTab.getByLabel("Plot name")).toHaveValue("First tab");
  await otherTab.getByLabel("Plot name").fill("Second tab");
  await otherTab.locator("#equipment-panel").getByRole("button", { name: "Cajón" }).click();

  await expect(name).toHaveValue("Second tab");
  await expect(items(page)).toHaveCount(sampleSize + 1);
  await page.getByRole("button", { name: "My plots" }).click();
  await expect(page.getByLabel("Name of Second tab")).toBeVisible();
  await otherTab.getByLabel("Plot name").fill("Renamed");
  await expect(page.getByLabel("Name of Renamed")).toBeVisible();
});

test("keeps the plots window open when selecting text ends outside it", async ({ page }) => {
  const plots = page.getByRole("dialog", { name: "My plots" });
  await page.getByRole("button", { name: "My plots" }).click();
  const box = (await plots.locator(".plot-list input").first().boundingBox())!;
  await drag(page, { x: box.x + 20, y: box.y + box.height / 2 }, { x: 5, y: 300 });
  await expect(plots).toBeVisible();

  await page.mouse.click(5, 300);
  await expect(plots).toBeHidden();
});

test("asks before leaving a plot that can't be saved", async ({ page }) => {
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new Error("full");
    };
  });
  await card(page, "Cajón").click();
  await page.getByRole("button", { name: "My plots" }).click();
  await expect(page.getByText("This browser isn't saving your plots.")).toBeVisible();
  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Empty stage" }).click();
  await expect(items(page)).toHaveCount(sampleSize + 1);
});

test("uses a drawer for the equipment on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.reload();
  const panel = page.locator("#equipment-panel");
  const stage = page.locator(".stage-canvas");
  await expect(panel).toBeHidden();

  await page.getByRole("button", { name: "Equipment", exact: true }).click();
  await expect(panel).toBeVisible();
  const picture = (await stage.boundingBox())!;
  const drawer = (await panel.boundingBox())!;
  expect(picture.y + picture.height).toBeLessThanOrEqual(drawer.y);
  expect(picture.width).toBeGreaterThan(300);

  await card(page, "Cajón").click();
  await dragFromPanel(page, "Drum kit", 600, 300);
  await expect(items(page)).toHaveCount(sampleSize + 2);

  await page.getByRole("button", { name: "Done" }).click();
  await expect(panel).toBeHidden();
  await expect(labelField(page)).toHaveValue("Drum kit");
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  expect(height).toBeLessThanOrEqual(667);

  // The channel list covers the stage until it is closed.
  await page.getByRole("button", { name: "Done" }).click();
  await showChannels(page);
  await expect(stage).toBeHidden();
  await expect(page.locator(".channel-list li")).toHaveCount(21);
  await page.getByRole("button", { name: "Done" }).click();
  await expect(stage).toBeVisible();
});

test("zooms and moves around, and still exports the whole stage", async ({ page }) => {
  const zoomIn = page.getByRole("button", { name: "Zoom in" });
  const wholeStage = await exportPng(page);
  const amp = item(page, "Guitar amp");
  const before = (await amp.boundingBox())!;

  await zoomIn.click();
  await zoomIn.click();
  await expect.poll(async () => (await amp.boundingBox())!.width).toBeGreaterThan(before.width * 2);
  expect(await largestColorDifference(page, [wholeStage, await exportPng(page)])).toBeLessThan(6);

  // Scrolling moves the view, not the items.
  const drums = item(page, "Drum kit").locator("> g");
  const start = await stagePoint(page, 500, 250);
  await page.mouse.move(start.x, start.y);
  await page.mouse.wheel(60, -40);
  await expect(async () => {
    const moved = await stagePoint(page, 500, 250);
    expect(moved.x).toBeCloseTo(start.x - 60, 0);
    expect(moved.y).toBeCloseTo(start.y + 40, 0);
  }).toPass({ timeout: 5000 });
  await expect(drums).toHaveAttribute("transform", /translate\(400 90\)/);

  // A drag selects here too, and leaves the view where it is.
  const view = await page.locator(".stage-canvas").getAttribute("viewBox");
  await drag(page, await stagePoint(page, 500, 200), await stagePoint(page, 440, 340));
  await expect(selected(page)).toHaveCount(0);
  await drag(page, await stagePoint(page, 500, 200), await stagePoint(page, 400, 340));
  await expect(labelField(page)).toHaveValue("Lead vocal");
  await expect(page.locator(".stage-canvas")).toHaveAttribute("viewBox", view!);
  await page.keyboard.press("Escape");

  // Equipment dropped back on the panel isn't added to the part of the stage behind it.
  const button = (await card(page, "Cajón").boundingBox())!;
  await drag(page, { x: button.x + 20, y: button.y + 20 }, { x: button.x + 90, y: button.y + 60 });
  await expect(items(page)).toHaveCount(sampleSize);

  await page.getByRole("button", { name: /show the whole stage$/ }).click();
  await expect.poll(async () => (await amp.boundingBox())!.width).toBeCloseTo(before.width, 0);
});

test("edits with the keyboard after picking a character", async ({ page }) => {
  await item(page, "Guitarist").press("Enter");
  await page.getByRole("button", { name: /^Character/ }).click();
  await page.getByRole("button", { name: "Braids and headband, purple shirt" }).click();
  await page.keyboard.press("r");
  await expect(item(page, "Guitarist").locator("> g")).toHaveAttribute("transform", /rotate\(15\)/);
  await page.keyboard.press("Escape");
  await expect(selected(page)).toHaveCount(0);
});

test("fits the stage's settings beside an open channel list", async ({ page }) => {
  await showChannels(page);
  for (const width of [1280, 1000, 800, 730]) {
    await page.setViewportSize({ width, height: 700 });
    await expect(page.getByRole("button", { name: "Audience on the right" })).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

test("fits the editing tools on the narrowest phones", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.reload();
  await item(page, "Guitarist").press("Enter");
  await expect(page.getByRole("button", { name: "Delete" })).toBeInViewport({ ratio: 1 });
  const { width } = (await page.locator(".selection-actions").boundingBox())!;
  expect(width).toBeLessThanOrEqual(304);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("keeps the first message inside the stage", async ({ page }) => {
  await startEmpty(page);
  const message = page.locator(".empty-stage > div");
  const template = page.getByRole("button", { name: "Choose a template" });
  for (const [width, height] of [[810, 273], [360, 640], [1280, 720]]) {
    await page.setViewportSize({ width, height });
    await page.reload();
    await expect(template).toBeVisible();
    await expect(async () => {
      const stage = (await page.locator(".stage-canvas > rect").first().boundingBox())!;
      const box = (await message.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(stage.x);
      expect(box.y).toBeGreaterThanOrEqual(stage.y);
      expect(box.x + box.width).toBeLessThanOrEqual(stage.x + stage.width + 1);
      expect(box.y + box.height).toBeLessThanOrEqual(stage.y + stage.height + 1);
    }).toPass({ timeout: 5000 });
  }
});

test("never covers the stage or its captions with buttons", async ({ page }) => {
  const getCovered = () =>
    page.evaluate(() => {
      const buttons = [...document.querySelectorAll(".stage-tools > *")].map((element) =>
        element.getBoundingClientRect(),
      );
      const parts = document.querySelectorAll(".stage-canvas > rect:first-child, .stage-caption");
      return [...parts].filter((part) => {
        const { left, right, top, bottom } = part.getBoundingClientRect();
        return buttons.some(
          (box) =>
            left < box.right && right > box.left && top < box.bottom && bottom > box.top,
        );
      }).length;
    });

  const screens = [[373, 662], [360, 640], [670, 378], [740, 560], [1000, 700], [1280, 720]];
  // A deep stage fills the height, and a wide one the width.
  for (const stage of [{ width: 300, height: 1000 }, { width: 800, height: 500 }]) {
    await page.evaluate((plot) => {
      localStorage.clear();
      localStorage.setItem("stage-plot-builder:plot:v3", JSON.stringify(plot));
    }, { ...sampleBand, stage, items: sampleBand.items.slice(0, 1) });
    for (const [width, height] of screens) {
      await page.setViewportSize({ width, height });
      await page.reload();
      await expect(items(page)).toHaveCount(1);
      await expect.poll(getCovered, `${width} x ${height}`).toBe(0);
      const add = page.getByRole("button", { name: "Equipment", exact: true });
      if ((await add.count()) === 0) continue;
      await add.click();
      await expect.poll(getCovered, `${width} x ${height} with the panel`).toBe(0);
    }
  }
});

for (const [name, width, height] of [["upright", 407, 780], ["sideways", 800, 357], ["on a low screen", 640, 320], ["on the lowest screen", 810, 273]] as const) {
  test(`shows what can be done now on a phone, ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.reload();
    const getStage = () => page.locator(".stage-canvas").boundingBox();
    const add = page.getByRole("button", { name: "Equipment", exact: true });
    const done = page.getByRole("button", { name: "Done", exact: true });
    await expect(page.getByRole("button", { name: "Side panel" })).toHaveCount(0);
    await expect(add).toBeVisible();
    const before = await getStage();

    // The editing tools take the place of the buttons, without moving the stage.
    await clickStage(page, 170, 220);
    await expect(labelField(page)).toHaveValue("Guitarist");
    await expect(add).toHaveCount(0);
    expect(await getStage()).toEqual(before);
    await page.getByRole("button", { name: /^Character/ }).click();
    await page.getByRole("button", { name: "Braids and headband, purple shirt" }).click();
    await done.click();
    await expect(selected(page)).toHaveCount(0);
    expect(await getStage()).toEqual(before);

    await add.click();
    await card(page, "Cajón").click();
    await expect(items(page)).toHaveCount(sampleSize + 1);
    await done.click();
    await expect(labelField(page)).toHaveValue("Cajón");
    await done.click();
    await page.getByRole("button", { name: /^Channels/ }).click();
    await expect(page.locator(".channel-name").first()).toBeVisible();
    await done.click();
    await expect(add).toBeVisible();

    // What is only set once in a while is in a menu, which stays open for the next setting.
    await page.getByRole("button", { name: "Stage settings" }).click();
    await page.getByLabel("Stage width").selectOption("10 m");
    await page.getByRole("button", { name: "Audience on the left" }).click();
    await expect(page.locator(".stage-caption").filter({ hasText: "Audience" })).toHaveCount(2);
    await page.getByRole("button", { name: "Grid" }).click();
    await expect(page.getByRole("button", { name: "Grid" })).toHaveAttribute("aria-pressed", "false");
    page.once("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "Clear stage" }).click();
    await expect(items(page)).toHaveCount(0);
    await expect(page.getByLabel("Stage width")).toBeHidden();
  });
}

test.describe("on a phone", () => {
  test.use({ viewport: { width: 407, height: 780 }, hasTouch: true });
  // Only Chromium can send real touch gestures, which the browser may take over to scroll.
  test.skip(({ browserName }) => browserName !== "chromium", "needs Chromium's touch input");

  type Point = { x: number; y: number };

  async function touchDrag(page: Page, fingers: { from: Point; to: Point }[]) {
    const steps = 12;
    const session = await page.context().newCDPSession(page);
    const at = (step: number) =>
      fingers.map(({ from, to }, id) => ({
        id,
        x: from.x + ((to.x - from.x) * step) / steps,
        y: from.y + ((to.y - from.y) * step) / steps,
      }));
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: at(0) });
    for (let step = 1; step <= steps; step++) {
      await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: at(step) });
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  }

  async function getMiddle(page: Page, selector: string) {
    const box = (await page.locator(selector).boundingBox())!;
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  }

  test("moves and turns an item in one gesture each", async ({ page }) => {
    const art = item(page, "Drum kit").locator("> g");
    const start = await stagePoint(page, 400, 90);
    await touchDrag(page, [{ from: start, to: await stagePoint(page, 400, 250) }]);
    await expect(art).toHaveAttribute("transform", "translate(400 250) rotate(0)");

    await touchDrag(page, [
      { from: await getMiddle(page, ".rotate-handle"), to: await stagePoint(page, 600, 254) },
    ]);
    await expect(art).toHaveAttribute("transform", "translate(400 250) rotate(90)");
    await page.getByRole("button", { name: "Undo" }).click();
  });

  test("keeps the turn handle on the screen when zoomed in", async ({ page }) => {
    await page.getByRole("button", { name: "Zoom in" }).click();
    await page.getByRole("button", { name: "Zoom in" }).click();
    const start = await stagePoint(page, 500, 250);
    await touchDrag(page, [{ from: start, to: { x: start.x, y: start.y + 300 } }]);
    // Right after the swipe, when Chromium on Linux sends no click for the tap.
    const drums = await stagePoint(page, 400, 90);
    await page.touchscreen.tap(drums.x, drums.y);

    const stage = (await page.locator(".stage-canvas").boundingBox())!;
    const { x, y } = await getMiddle(page, ".rotate-handle");
    expect(x).toBeGreaterThan(stage.x);
    expect(x).toBeLessThan(stage.x + stage.width);
    expect(y).toBeGreaterThan(stage.y);
    expect(y).toBeLessThan(stage.y + stage.height);
  });

  test("turns several items with a finger", async ({ page }) => {
    await page.getByRole("button", { name: "Select several" }).tap();
    for (const [x, y] of [[400, 90], [640, 80]]) {
      const point = await stagePoint(page, x, y);
      await page.touchscreen.tap(point.x, point.y);
    }
    await expect(page.getByText("2 selected")).toBeVisible();
    await touchDrag(page, [
      { from: await getMiddle(page, ".rotate-handle"), to: await stagePoint(page, 700, 85) },
    ]);
    for (const name of ["Drum kit", "Bass amp"])
      await expect(item(page, name).locator("> g")).toHaveAttribute("transform", /rotate\(105\)/);
    await expect(page.getByText("2 selected")).toBeVisible();
  });

  test("selects several items by tapping, and moves them together", async ({ page }) => {
    const tap = async (x: number, y: number) => {
      const point = await stagePoint(page, x, y);
      await page.touchscreen.tap(point.x, point.y);
    };
    await page.getByRole("button", { name: "Select several" }).tap();
    await tap(170, 80);
    await tap(400, 90);
    await tap(640, 80);
    await tap(640, 80);
    await expect(selected(page)).toHaveCount(2);

    await touchDrag(page, [
      { from: await stagePoint(page, 170, 80), to: await stagePoint(page, 170, 180) },
    ]);
    const amp = await item(page, "Guitar amp").locator("> g").getAttribute("transform");
    const drums = await item(page, "Drum kit").locator("> g").getAttribute("transform");
    const getY = (transform: string | null) => Number(transform!.split(/[ )]/)[1]);
    expect(getY(amp)).toBeGreaterThan(150);
    expect(getY(drums)).toBe(getY(amp) + 10);

    // Between the items, a drag moves them too.
    await touchDrag(page, [
      { from: await stagePoint(page, 265, 140), to: await stagePoint(page, 265, 190) },
    ]);
    await expect
      .poll(async () => getY(await item(page, "Drum kit").locator("> g").getAttribute("transform")))
      .toBeGreaterThan(getY(drums) + 30);
    await expect(selected(page)).toHaveCount(2);

    // The first tap on the empty stage ends it, as with one item.
    await tap(60, 400);
    await expect(selected(page)).toHaveCount(0);
    await tap(640, 80);
    await expect(labelField(page)).toHaveValue("Bass amp");
  });

  test("deselects with a tap that sends no click, as right after a swipe", async ({ page }) => {
    const amp = await stagePoint(page, 170, 80);
    await page.touchscreen.tap(amp.x, amp.y);
    await expect(selected(page)).toHaveCount(1);
    await page.evaluate(() =>
      window.addEventListener("click", (event) => event.stopImmediatePropagation(), true),
    );
    const empty = await stagePoint(page, 60, 400);
    await page.touchscreen.tap(empty.x, empty.y);
    await expect(selected(page)).toHaveCount(0);
  });

  test("keeps a typed size when another item is tapped", async ({ page }) => {
    await page.getByRole("button", { name: "Equipment", exact: true }).tap();
    await page.getByRole("button", { name: "More", exact: true }).tap();
    await card(page, "Custom item").tap();
    await page.getByRole("button", { name: "Done", exact: true }).tap();
    await page.getByLabel("Width in metres").fill("2");
    const drums = await stagePoint(page, 400, 90);
    await page.touchscreen.tap(drums.x, drums.y);
    await expect(labelField(page)).toHaveValue("Drum kit");
    await item(page, "Custom item").press("Enter");
    await expect(page.getByLabel("Width in metres")).toHaveValue("2");
  });

  test("zooms with two fingers without moving the item under them", async ({ page }) => {
    const art = item(page, "Drum kit").locator("> g");
    const { x, y } = await stagePoint(page, 400, 90);
    await touchDrag(page, [
      { from: { x, y }, to: { x: x - 40, y } },
      { from: { x: x + 40, y }, to: { x: x + 80, y } },
    ]);
    await expect(page.getByRole("button", { name: /^300%/ })).toBeVisible();
    await expect(art).toHaveAttribute("transform", "translate(400 90) rotate(0)");
  });

  test("changes the order of the channels", async ({ page }) => {
    await showChannels(page);
    const from = await getMiddle(page, ".channel-list li:nth-child(1) .channel-handle");
    const to = await getMiddle(page, ".channel-list li:nth-child(4) .channel-handle");
    await touchDrag(page, [{ from, to: { x: to.x, y: to.y + 10 } }]);
    await expect
      .poll(async () => (await channelNames(page)).slice(0, 4))
      .toEqual(["Snare", "Hi-hat", "Tom 1", "Kick"]);
  });

  test("drags equipment up from the drawer", async ({ page }) => {
    await page.getByRole("button", { name: "Equipment", exact: true }).click();
    await card(page, "Cajón").scrollIntoViewIfNeeded();
    const box = (await card(page, "Cajón").boundingBox())!;
    const from = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    await touchDrag(page, [{ from, to: await stagePoint(page, 550, 300) }]);
    await expect(items(page)).toHaveCount(sampleSize + 1);
    await expect(item(page, "Cajón").locator("> g")).toHaveAttribute(
      "transform",
      /translate\(550 300\)/,
    );
  });
});
