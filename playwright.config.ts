import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:4173";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL: url, trace: "on-first-retry" },
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"] },
    { name: "firefox", use: devices["Desktop Firefox"] },
    // Playwright's WebKit sometimes sends mouse events without a position, on any page. The tests report it.
    { name: "webkit", use: devices["Desktop Safari"], retries: 1 },
  ],
  webServer: {
    command: "npm run build && npm run preview -- --port 4173 --strictPort",
    url,
  },
});
