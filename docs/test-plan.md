# Risk-based audit plan

## Test target and method

Test the default Testers Blog experience in GAD 2.9.1 at `47886e828f20630c9abc406c8496339afed146e8`. GAD is an upstream QA practice app with deliberately introduced defects. Test the default behavior in an isolated loopback container with the bundled data and synthetic identities. Exploratory execution is agent-driven through a real browser and local API, with scripted actions and adaptive follow-up. Human exploratory execution is outside this audit.

## Charters and priorities

| Priority | Charter | Observable risks |
| --- | --- | --- |
| P1 | Start, navigation, and article reading | Routes render, articles can be discovered, and a selected article opens with matching content. |
| P1 | Sign-in, sign-out, and form validation | A synthetic user can register and sign in, invalid inputs receive feedback, and signing out clears the session. |
| P1 | API behavior and UI/API consistency | Core read endpoints return documented status and shape. Search, pagination, missing resources, and normal user-generated data behave consistently. |
| P2 | Mobile-sized use | Home navigation, forms, and article reading remain usable on a Chromium mobile viewport. |

Use the upstream feature overview, the local rendered affordances, and the pinned REST OpenAPI contract to derive expected results. Treat uncertain or unstated requirements as observations. Reproduce suspected discrepancies using a fresh browser context or a separate HTTP client and request before confirming a defect. Group closely related symptoms under one defect when they share the same underlying problem. [Upstream feature overview](https://github.com/jaktestowac/gad-gui-api-demo/blob/47886e828f20630c9abc406c8496339afed146e8/README.md#features) · [REST API contract](https://github.com/jaktestowac/gad-gui-api-demo/blob/47886e828f20630c9abc406c8496339afed146e8/public/tools/schema/openapi_rest_demo.json)

## Evidence and gate

Record one scenario, expected result, observed result, and status per executed case. Retain sanitized HTTP responses or browser captures for reproduced defects. Rank severity by observable user impact and priority by follow-up value. Start with UI and API smoke checks, then execute the charters. The baseline regression gate covers demonstrated supported behavior. Run confirmed defects separately against correct-behavior assertions. Root cause inspection follows black-box confirmation.

The audit covers the Testers Blog on Windows through desktop Chromium, a Chromium mobile viewport, and Firefox smoke. Other GAD sub-apps, real mobile devices, performance, security assessment, and full accessibility conformance are outside the scope.
