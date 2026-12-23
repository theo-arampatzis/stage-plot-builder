import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";

const sampleSize = 8;
const items = (page: Page) => page.locator(".stage-canvas > g");
const labelField = (page: Page) => page.getByLabel("Equipment label");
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

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(items(page)).toHaveCount(sampleSize);
});

test("adds equipment by click and by drag", async ({ page }) => {
  await page.getByRole("button", { name: "Microphone" }).click();
  await expect(item(page, "New microphone")).toHaveCount(1);

  const button = await page.getByRole("button", { name: "Amplifier" }).boundingBox();
  await drag(page, { x: button!.x + 20, y: button!.y + 20 }, await stagePoint(page, 220, 200));
  await expect(item(page, "New amplifier")).toHaveCount(1);
  await expect(items(page)).toHaveCount(sampleSize + 2);
});

test("moves an item, and removes it when dragged off the stage", async ({ page }) => {
  const label = item(page, "Guitar amp").locator("text");
  const before = await label.boundingBox();
  const target = await stagePoint(page, 80, 60);
  await drag(page, await stagePoint(page, 150, 130), target);
  await expect.poll(async () => (await label.boundingBox())!.x).toBeLessThan(before!.x - 20);

  await drag(page, target, await stagePoint(page, 300, 390));
  await expect(item(page, "Guitar amp")).toHaveCount(0);
});

test("deletes with the button and keys, but not while typing", async ({ page }) => {
  await clickStage(page, 150, 130);
  await page.getByRole("button", { name: "Delete" }).click();
  await expect(items(page)).toHaveCount(sampleSize - 1);

  await clickStage(page, 450, 130);
  await placeCursorAtEnd(page);
  await labelField(page).press("Backspace");
  await expect(labelField(page)).toHaveValue("Bass am");
  await expect(items(page)).toHaveCount(sampleSize - 1);

  await clickStage(page, 450, 130);
  await page.keyboard.press("Delete");
  await expect(items(page)).toHaveCount(sampleSize - 2);
});

test("undoes and redoes a rename as one step", async ({ page }) => {
  await clickStage(page, 150, 130);
  await placeCursorAtEnd(page);
  await labelField(page).pressSequentially(" left");
  await expect(labelField(page)).toHaveValue("Guitar amp left");

  await page.keyboard.press("ControlOrMeta+z");
  await expect(labelField(page)).toHaveValue("Guitar amp");
  await expect(page.getByRole("button", { name: "Undo" })).toBeDisabled();

  await page.keyboard.press("ControlOrMeta+Shift+z");
  await expect(labelField(page)).toHaveValue("Guitar amp left");
});

test("restores the stage after a refresh, and resets it", async ({ page }) => {
  await page.getByRole("button", { name: "Microphone" }).click();
  await labelField(page).fill("Saxophone");
  await page.reload();
  await expect(item(page, "Saxophone")).toHaveCount(1);

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(items(page)).toHaveCount(sampleSize);
  await expect(item(page, "Saxophone")).toHaveCount(0);
});

test("exports a PNG without the selection highlight", async ({ page }) => {
  async function exportPng() {
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download PNG" }).click();
    const file = await download;
    expect(file.suggestedFilename()).toBe("stage-plot.png");
    return readFile(await file.path());
  }

  const unselected = await exportPng();
  expect(unselected.readUInt32BE(16)).toBe(2400);
  expect(unselected.readUInt32BE(20)).toBe(1600);

  await clickStage(page, 150, 130);
  await expect(page.locator(".selection-highlight")).toHaveCount(1);
  expect((await exportPng()).equals(unselected)).toBe(true);

  await labelField(page).fill("Changed");
  expect((await exportPng()).equals(unselected)).toBe(false);
});

test("fits the window, and hiding the panel gives the stage more room", async ({ page }) => {
  const stage = page.locator(".stage-canvas");
  const panel = page.getByRole("complementary", { name: "Equipment" });
  const toggle = page.getByRole("button", { name: "Equipment panel" });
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

test("has no sideways scrolling on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await clickStage(page, 150, 130);
  await expect(labelField(page)).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
