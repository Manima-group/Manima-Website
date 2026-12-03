import { defineConfig, devices } from "@playwright/test";

// Expects the exported site served on BASE_URL (default http://localhost:3000): npm run build && npm start.
export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  retries: 0,
  use: { baseURL: process.env.BASE_URL || "http://localhost:3000", trace: "off" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
