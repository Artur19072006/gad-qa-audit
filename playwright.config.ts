import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { loadEnvFile } from "node:process";

const envFile = resolve(__dirname, ".env");
if (existsSync(envFile)) loadEnvFile(envFile);

export const reportRoot = process.env.GAD_REPORT_DIR ?? "reports/local";

const url = new URL(process.env.GAD_BASE_URL ?? "http://127.0.0.1:3300");
if (
  url.protocol !== "http:" ||
  !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) ||
  url.username ||
  url.password ||
  url.pathname !== "/" ||
  url.search ||
  url.hash
) {
  throw new Error("GAD_BASE_URL must be a loopback HTTP origin.");
}

export default defineConfig({
  testDir: "./tests",
  outputDir: `${reportRoot}/regression/artifacts`,
  retries: 0,
  workers: 2,
  forbidOnly: true,
  reporter: [
    ["list"],
    ["json", { outputFile: `${reportRoot}/regression/results.json` }],
    ["html", { outputFolder: `${reportRoot}/regression/html`, open: "never" }],
  ],
  use: {
    baseURL: url.origin,
    serviceWorkers: "block",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "api", testDir: "./tests/api" },
    {
      name: "chromium",
      testDir: "./tests/ui",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile-chromium",
      testDir: "./tests/mobile",
      use: { ...devices["Pixel 7"] },
    },
    {
      name: "firefox-smoke",
      testDir: "./tests/ui",
      grep: /@smoke/,
      use: { ...devices["Desktop Firefox"] },
    },
  ],
});
