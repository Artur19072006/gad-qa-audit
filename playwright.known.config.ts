import { defineConfig } from "@playwright/test";
import config, { reportRoot } from "./playwright.config";

export default defineConfig({
  ...config,
  testDir: "./tests/known-defects",
  outputDir: `${reportRoot}/known-defects/artifacts`,
  reporter: [
    ["list"],
    ["json", { outputFile: `${reportRoot}/known-defects/results.json` }],
    [
      "html",
      { outputFolder: `${reportRoot}/known-defects/html`, open: "never" },
    ],
  ],
  projects: [{ name: "defect-reproduction" }],
});
