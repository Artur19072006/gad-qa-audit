# GAD QA Audit & Test Automation

Personal QA practice project for a portfolio. It audits the Testers Blog in **GAD 2.9.1**, the third-party GUI and REST API practice application from jaktestowac.pl. GAD contains deliberately introduced defects. The exploratory sessions were driven by an automated agent through a real browser and local HTTP clients. The Playwright suite is independently authored.

## Results at a glance

| Work | Verified result |
| --- | --- |
| Exploratory audit | 35 scenarios executed. 32 passed, 2 failed against the same confirmed defect, and 1 produced an inconsistent observation. |
| Standard automation | 30 passed on the pinned baseline and 30 passed on the isolated patch. |
| Defect reproduction | Both correct-behavior checks failed on the baseline with HTTP 404. Both passed against the isolated patch. |
| Confirmed defect | Medium severity. The published article search route returned HTTP 404. The collection route used by the browser continued to work. |

The audit covers article discovery, sorting and pagination, comment navigation and lifecycle, registration, login and logout, validation, REST contracts, and UI/API consistency. The standard suite has 14 API runs, 13 desktop Chromium UI runs, 2 runs at a Pixel 7 emulated viewport, and 1 Firefox smoke run. The same homepage smoke test is shared by Chromium and Firefox.

Read the [execution report](reports/execution-report.md), [case ledger](docs/test-cases.md), [defect report](bug-reports/GAD-001.md), or the [portfolio package](portfolio/README.md).

## Run locally

Start the pinned sibling GAD checkout on loopback using the [local setup guide](docs/local-setup.md). The UI is at `http://127.0.0.1:3300/`, the REST API at `http://127.0.0.1:3300/api`, and Swagger at `/tools/swagger.html`. This setup reproduces the upstream baseline. The [root cause report](docs/root-cause.md) records the historical results of the separate local fix.

```bash
npm ci
npx playwright install --only-shell chromium
npx playwright install firefox
npm run typecheck
npm run lint
npm test
npm run report
```

Use `npm run test:smoke` for the short availability check. Use `npm run test:known` to reproduce GAD-001 separately. Its assertions intentionally require the correct behavior and exit with code 1 on the unchanged upstream baseline. HTML and full JSON reports are written under `reports/local/`. A compact [machine-readable execution summary](reports/execution-summary.json) records the verified runs.

## Repository guide

- [Test plan](docs/test-plan.md), [executed cases](docs/test-cases.md), and [observations](docs/observations.md)
- [Defect index](bug-reports/README.md), [sanitized HTTP evidence](evidence/GAD-001-response.json), and [root cause and regression](docs/root-cause.md)
- `tests/api`, `tests/ui`, and `tests/mobile` for the standard gate, and `tests/known-defects` for the separate reproduction suite
- The standard regression gate also runs on GitHub Actions. The audit metrics above record the local runs. [Workflow](.github/workflows/qa.yml) · [Hosted run results](https://github.com/Artur19072006/gad-qa-audit/actions/workflows/qa.yml)

## Upstream and boundaries

The upstream baseline is pinned to `47886e828f20630c9abc406c8496339afed146e8`. Its `LICENSE` contains GNU GPL v3.0 and its package metadata says ISC. That discrepancy remains unresolved. Upstream source, assets, and the isolated fix are outside the QA publication snapshot. This snapshot contains independent QA code, original documentation, report screenshots, and a sanitized summary of the observed HTTP responses. The upstream checkout is fetched separately for local testing. [Upstream project](https://github.com/jaktestowac/gad-gui-api-demo/tree/47886e828f20630c9abc406c8496339afed146e8) · [LICENSE](https://github.com/jaktestowac/gad-gui-api-demo/blob/47886e828f20630c9abc406c8496339afed146e8/LICENSE) · [Package metadata](https://github.com/jaktestowac/gad-gui-api-demo/blob/47886e828f20630c9abc406c8496339afed146e8/package.json)

Testing was local and used synthetic data. Coverage is limited to the scoped blog features, selected browsers, and one emulated mobile viewport. Security, performance, other GAD modules, and physical-device coverage remain outside the audit. GAD-001 remains open in the upstream baseline. The optional patch has only been verified locally.
