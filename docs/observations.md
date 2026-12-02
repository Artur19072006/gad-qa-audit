# Exploratory observations

## OBS-01 — Inconsistent duplicate-registration result

The first local HTTP session sent the same synthetic registration twice. Both requests returned HTTP 201 and different record IDs. An independent Playwright API client and five further Node HTTP pairs each returned HTTP 409 on the repeated request. The observation occurred once in seven pairs. The OpenAPI describes HTTP 409 for conflicting email. The sample does not establish a repeatable trigger. The finding remains unconfirmed and outside the regression gate. [REST API contract](https://github.com/jaktestowac/gad-gui-api-demo/blob/47886e828f20630c9abc406c8496339afed146e8/public/tools/schema/openapi_rest_demo.json)

## OBS-02 — An empty search offers no textual feedback

A query with no matching articles returned an empty list and cleared the cards. The resulting page contained no textual “no results” message. A concise empty-state message could improve clarity. The audited materials provide no explicit empty-state copy requirement.
