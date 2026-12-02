# Publication manifest

## GitHub source snapshot

Use the reviewed, history-free `gad-qa-audit-publication.zip` as the initial source snapshot. It contains the 38 files below. The private development history retains an earlier application screenshot, so it remains separate from the proposed public history. The upstream checkout, local patch worktree, GAD screens and assets, raw Playwright output, and Toolshop materials all stay outside the snapshot.

```text
.env.example
.gitattributes
.github/workflows/qa.yml
.gitignore
README.md
bug-reports/GAD-001.md
bug-reports/README.md
docs/local-setup.md
docs/observations.md
docs/publication-manifest.md
docs/root-cause.md
docs/test-cases.md
docs/test-plan.md
evidence/GAD-001-response.json
infra/Dockerfile
infra/Dockerfile.dockerignore
package-lock.json
package.json
playwright.config.ts
playwright.known.config.ts
portfolio/README.md
portfolio/qa-summary.pdf
portfolio/screenshots/01-baseline-regression.png
portfolio/screenshots/02-defect-baseline.png
portfolio/screenshots/03-defect-patched.png
portfolio/screenshots/04-mobile-regression.png
reports/execution-report.md
reports/execution-summary.json
scripts/summarize.mjs
tests/api/articles.smoke.spec.ts
tests/api/blog.spec.ts
tests/fixtures.ts
tests/known-defects/article-search.spec.ts
tests/mobile/blog.spec.ts
tests/ui/articles.spec.ts
tests/ui/home.smoke.spec.ts
tests/ui/session.spec.ts
tsconfig.json
```

The upstream `LICENSE` and `package.json` still disagree at the tested commit. The source snapshot links to both and fetches the upstream app separately for local or CI verification. The QA package declares no separate reuse license. [Attribution and license boundaries](../README.md#upstream-and-boundaries)

## Upwork portfolio package

Use the title, single description field, and five proposed skill tags in [the portfolio copy](../portfolio/README.md). The separate `gad-qa-upwork-package.zip` contains that copy plus these five upload files. Extract the ZIP and use the PDF and PNGs individually.

```text
portfolio/qa-summary.pdf
portfolio/screenshots/01-baseline-regression.png
portfolio/screenshots/02-defect-baseline.png
portfolio/screenshots/03-defect-patched.png
portfolio/screenshots/04-mobile-regression.png
```

The portfolio describes personal practice with agent-assisted execution and no commercial client work. The patch results describe a past local experiment. The visible figures come from the Playwright reports and the exploratory case ledger. [Upwork field limits](https://support.upwork.com/hc/en-us/articles/360016144974-How-to-enhance-your-freelancer-profile) · [Upwork media requirements](https://support.upwork.com/hc/en-us/articles/39295662788115-Why-won-t-my-portfolio-item-publish)
