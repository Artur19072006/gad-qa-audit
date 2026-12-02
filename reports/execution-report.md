# Verified execution report

GAD 2.9.1 (`47886e828f20630c9abc406c8496339afed146e8`) was tested locally on December 1–2, 2026 in the Europe/Kiev timezone. The Windows 11 host used Docker Engine 29.9.3, Node 24.16.0, npm 11.13.0, Playwright 1.65.1, and TypeScript 6.0.3. Desktop Chromium and the Pixel 7 emulation used Chromium Headless Shell 159.0.8154.6. Firefox 159.0 ran the homepage smoke check.

| Run | Passed | Failed | Skipped | Duration |
| --- | ---: | ---: | ---: | ---: |
| GAD smoke after setup | 3 | 0 | 0 | 6.0 s |
| Baseline regression | 30 | 0 | 0 | 21.4 s |
| Baseline GAD-001 reproduction | 0 | 2 | 0 | 1.4 s |
| Patched GAD-001 reproduction | 2 | 0 | 0 | 0.8 s |
| Patched regression | 30 | 0 | 0 | 17.8 s |

Result labels reflect actual Playwright outcomes. The two baseline failures are correct-behavior checks that reproduced an application defect. The reports recorded zero flaky outcomes and zero retries in these runs. There are 29 unique standard scenarios across 30 runs, because Chromium and Firefox share the homepage test. Adding the two reproduction scenarios gives 31 unique automated scenarios. [Machine-readable execution summary](execution-summary.json)

The 35 exploratory scenarios are counted separately from automation and smoke. Their 2 failures concern the same defect. Duplicate registration had a conflicting first result and remained an observation after six follow-up pairs. [Exploratory ledger](../docs/test-cases.md) · [Observations](../docs/observations.md)

## Setup and review notes

- During setup, the first smoke run met a stopped container. GAD's package check required installed packages in its runtime filesystem. Installing from the lockfile in the container before `npm run start` resolved it. Once the service was up, the UI smoke locator was updated to match the rendered article-card accessible name, after which all three smoke runs passed together. Earlier raw smoke outputs are retained under `reports/local/setup/`.
- The Playwright JSON and HTML for the baseline gate are under `reports/local/regression/`. The matching baseline failures are under `reports/local/known-defects/`. The two patched reports are under `reports/local/patched/`.
- After a clean `npm ci`, TypeScript and Prettier checks passed. Another baseline run produced 30 standard passes and the same two GAD-001 failures. This review run is retained separately under `reports/local/review/`.
- The historical totals in this report come from local runs. Published CI runs appear in the [GAD regression workflow history](https://github.com/Artur19072006/gad-qa-audit/actions/workflows/qa.yml).
- The audit used scoped browser automation and local HTTP, followed by targeted source inspection for GAD-001. It leaves all untested modules outside the coverage claim.

## Commands executed

Git operations included cloning and pinning the upstream checkout, initializing the independent QA repository, and creating the isolated `qa/gad-001` worktree. Docker commands built each image from its corresponding checkout, started separate containers, inspected logs and port mappings, and checked readiness with curl. [Exact reproduction commands](../docs/local-setup.md)

The QA commands included `npm ci`, `npx playwright install firefox`, `npm run test:smoke`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run test:known`, and `node scripts/summarize.mjs`. The Chromium shell installed during the earlier private setup was detected locally and reused. The two patched runs set `GAD_BASE_URL=http://127.0.0.1:3301` and `GAD_REPORT_DIR=reports/local/patched`.
