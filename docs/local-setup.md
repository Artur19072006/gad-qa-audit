# Reproduce the local audit

## Requirements

Git, Docker with Linux containers, and Node.js 24 with npm. The verified host used Windows 11, Docker Desktop 4.99.0, Engine 29.9.3, Node 24.16.0, and npm 11.13.0. Docker runs the upstream `npm run start` command, after installing the committed lockfile with `npm ci`. Dependency downloads use public registries. All application requests use loopback.

The upstream baseline stays in a sibling checkout. The Docker layer and writable container keep the synthetic data separate from the source checkout. Before the first run, verify that `127.0.0.1:3300` is free. If that port is in use, choose a free loopback port and a unique container name. Set `GAD_BASE_URL` to that origin when running the tests. Use the same Docker context for build, start, and teardown. [Upstream installation](https://github.com/jaktestowac/gad-gui-api-demo/blob/47886e828f20630c9abc406c8496339afed146e8/README.md#-deploy-on-local)

## Start the pinned baseline

Run from the root of `gad-qa-audit` with PowerShell. Use the existing sibling checkout if it is already pinned to this commit.

```powershell
$gadRef = '47886e828f20630c9abc406c8496339afed146e8'
git init ../gad-gui-api-demo
git -C ../gad-gui-api-demo fetch --depth 1 https://github.com/jaktestowac/gad-gui-api-demo.git $gadRef
git -C ../gad-gui-api-demo checkout --detach FETCH_HEAD
git -C ../gad-gui-api-demo rev-parse HEAD

docker build -f infra/Dockerfile -t gad-qa-baseline:2.9.1 ../gad-gui-api-demo
docker run -d --name gad-qa-baseline-291 -p 127.0.0.1:3300:3000 gad-qa-baseline:2.9.1
docker logs -f gad-qa-baseline-291
```

When GAD logs that it is listening, exit the log stream with Ctrl+C. The container keeps running. Verify `http://127.0.0.1:3300/` and `http://127.0.0.1:3300/api/articles`. Swagger is at `http://127.0.0.1:3300/tools/swagger.html`. Its OpenAPI document is at `/tools/schema/openapi_rest_demo.json`. In Swagger, choose `/api` as the server to target this container on port 3300.

To restart the same container and keep its disposable data, use `docker start gad-qa-baseline-291`. To stop it, use `docker stop gad-qa-baseline-291`. Removing only this stopped container discards its test data. Create a fresh container from the same image to restore the bundled data.

## Run and inspect the tests

```powershell
npm.cmd ci
$env:PLAYWRIGHT_SKIP_BROWSER_GC = '1'
npx.cmd playwright install --only-shell chromium
npx.cmd playwright install firefox
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run test:smoke
New-Item -ItemType Directory -Force reports/local/setup | Out-Null
Copy-Item reports/local/regression/results.json reports/local/setup/ready-smoke.json
npm.cmd test
npm.cmd run report
```

On a Linux host, use `npm` and `npx`. Add `--with-deps` to the Playwright install commands on an Ubuntu runner as needed. The smoke subset writes to the main report path, so run the full suite afterwards for a full report. `npm run report` serves the standard report. Stop it with Ctrl+C. The local JSON report is `reports/local/regression/results.json`.

`npm run test:known` asserts correct behavior for the unresolved upstream defect. It exits with code 1 on the documented baseline. View its separate report with `npx playwright show-report reports/local/known-defects/html`. The default gate uses the four projects configured in `playwright.config.ts`. The known-defect cases use `playwright.known.config.ts`.

An optional `.env` can set `GAD_BASE_URL` to a loopback HTTP origin. Set `GAD_REPORT_DIR` to a subdirectory under `reports/local` to keep different runs separate. Existing process variables take precedence.

## Historical patch results

The isolated experiment is documented in [Root cause and verification](root-cause.md). Its private source worktree and raw reports are outside the public snapshot. The baseline, smoke tests, and both defect reproductions can be rerun using the commands above. The published execution summary preserves the historical comparison. The `scripts/summarize.mjs` maintainer utility requires both the baseline and private experiment reports to rebuild that comparison.
