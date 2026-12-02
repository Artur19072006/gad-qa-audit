import { readFileSync, writeFileSync } from "node:fs";

const runs = [
  ["setupSmoke", "reports/local/setup/ready-smoke.json"],
  ["baselineRegression", "reports/local/regression/results.json"],
  ["baselineDefectReproduction", "reports/local/known-defects/results.json"],
  ["patchedRegression", "reports/local/patched/regression/results.json"],
  [
    "patchedDefectReproduction",
    "reports/local/patched/known-defects/results.json",
  ],
];

function collect(suite) {
  const cases = (suite.specs ?? []).flatMap((spec) =>
    spec.tests.map((test) => ({
      name: spec.title,
      project: test.projectName,
      status: test.results.at(-1)?.status ?? "unexecuted",
    })),
  );
  return cases.concat((suite.suites ?? []).flatMap(collect));
}

const summary = Object.fromEntries(
  runs.map(([name, path]) => {
    const report = JSON.parse(readFileSync(path, "utf8"));
    const { startTime, duration, expected, unexpected, skipped, flaky } =
      report.stats;
    return [
      name,
      {
        startTime,
        durationMs: Math.round(duration),
        passed: expected,
        failed: unexpected,
        skipped,
        flaky,
        cases: report.suites.flatMap(collect),
      },
    ];
  }),
);

writeFileSync(
  "reports/execution-summary.json",
  `${JSON.stringify(summary, null, 2)}\n`,
);
