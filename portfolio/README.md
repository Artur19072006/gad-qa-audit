# Upwork portfolio package

## Project title

UI & REST API QA Audit with Playwright

## Project description

Personal QA practice project for GAD, a third-party application with deliberate defects. Agent-assisted exploratory testing covered 35 scenarios. An independent Playwright suite verified UI and REST API behavior on desktop, an emulated mobile viewport, and Firefox smoke. The documented article-search route returned HTTP 404 in two checks. Both passed on an isolated local fix, and all 30 standard checks passed on both versions. This project did not involve commercial client work.

## Relevant skills

Software QA · API Testing · Test Automation · Playwright · TypeScript

## Evidence gallery

| Screenshot | What it shows |
| --- | --- |
| [01 — Baseline regression](screenshots/01-baseline-regression.png) | Playwright reports 30 passing runs on the pinned upstream baseline. |
| [02 — Baseline reproduction](screenshots/02-defect-baseline.png) | Two GAD-001 checks fail on the baseline. The selected case shows HTTP 200 expected and HTTP 404 received. The capture ends above the local stack path. |
| [03 — Patched reproduction](screenshots/03-defect-patched.png) | The same two checks pass on the isolated patch. |
| [04 — Mobile regression](screenshots/04-mobile-regression.png) | The Playwright report filtered to the two passing scenarios at the Pixel 7 emulated Chromium viewport. |

The one-page [QA summary](qa-summary.pdf) gives the scope and verified results. All four images show independently authored QA reports. GAD belongs to the jaktestowac.pl project. The title and description are ready to paste into an Upwork portfolio entry. Upload the PDF and four PNG files individually. Leave the related Upwork job field blank for this personal project. [Upstream attribution and license](../README.md#upstream-and-boundaries) · [Upwork portfolio fields](https://support.upwork.com/hc/en-us/articles/360016144974-How-to-enhance-your-freelancer-profile)
