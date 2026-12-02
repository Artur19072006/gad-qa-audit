# GAD-001 root cause and regression

## Why the baseline returns 404

The OpenAPI publishes `GET /articles/search` under the `/api` server. The baseline mounts its generic data router at `/api` without an explicit handler or alias for that search path. The articles array uses the plural resource router. Its `/:id` GET handler interprets `search` as an article ID. The lookup finds no record and leaves the response unset, so the final router handler emits HTTP 404 and `{}`. The browser sends the same filter to `GET /api/articles?q=…`, which uses the collection query handler and returns a match. [Mount](https://github.com/jaktestowac/gad-gui-api-demo/blob/47886e828f20630c9abc406c8496339afed146e8/server.js#L318-L324) · [Detail lookup](https://github.com/jaktestowac/gad-gui-api-demo/blob/47886e828f20630c9abc406c8496339afed146e8/json-server/router/plural.js#L217-L240) · [404 fallback](https://github.com/jaktestowac/gad-gui-api-demo/blob/47886e828f20630c9abc406c8496339afed146e8/json-server/router/index.js#L83-L89)

## Isolated change

The isolated experiment used branch `qa/gad-001` at private local commit `a9ccefc50a93f107048debcfb1f1742ef432472e`. Its parent is the unchanged baseline SHA. The only modified source file is `server.js`. A middleware before the existing route middleware normalizes the exact `GET /api/articles/search` path to `/api/articles` and preserves the query string. The normal collection filters, ordering, pagination, and response pipeline then handle the request. The patch source stays in the private worktree. The matrix below records its historical results.

## Verification

| Run | Baseline on port 3300 | Local patch on port 3301 |
| --- | --- | --- |
| Documented route, exact seeded title | HTTP 404 and `{}` | HTTP 200 and article ID 1 |
| Documented route, unmatched query | HTTP 404 and `{}` | HTTP 200 and no articles |
| Browser collection route, exact seeded title | HTTP 200 and article ID 1 | HTTP 200 and article ID 1 |
| Playwright correct-behavior reproduction | 0 passed, 2 failed | 2 passed, 0 failed |
| Standard Playwright regression | 30 passed | 30 passed |

The independent Node HTTP capture verifies both ports and controls. The baseline and patch use separate containers with the same bundled seed version. The standard suite checks article detail, missing IDs, HEAD behavior, collection filtering and pagination, UI navigation, user validation and sessions, and comments after the change. [Sanitized HTTP evidence](../evidence/GAD-001-response.json) · [Execution summary](../reports/execution-summary.json)
