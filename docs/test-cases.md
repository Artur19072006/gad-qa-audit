# Executed exploratory cases

Agent-driven browser and HTTP sessions against GAD 2.9.1 on `127.0.0.1:3300`. Browser checks used desktop Chromium or a Pixel 7 emulation. This ledger counts distinct scenarios. Repeated attempts for the same case do not increase the count. Expected behavior comes from the interface affordances and [pinned REST API contract](https://github.com/jaktestowac/gad-gui-api-demo/blob/47886e828f20630c9abc406c8496339afed146e8/public/tools/schema/openapi_rest_demo.json).

## Browser and UI

| ID | Scenario | Expected | Observed | Status |
| --- | --- | --- | --- | --- |
| UI-01 | Open the home page and select Articles | The Articles module opens | Home card navigated to `/articles.html` | Pass |
| UI-02 | Open a fresh article index | First page reflects the six-item page-size selection | Page 1 rendered six cards | Pass |
| UI-03 | Select Next | Second page shows different results | Page changed to 2 with six cards and a different first title | Pass |
| UI-04 | Select Prev | Original page and first title return | Page 1 and the original first title returned | Pass |
| UI-05 | Select three items per page | List contains three articles | Request selected limit 3 and three cards rendered | Pass |
| UI-06 | Search for a seeded title | Matching article appears | The title was displayed. The response contained one item | Pass |
| UI-07 | Search for an unmatched synthetic string | No article cards appear | Response was an empty list and the cards cleared | Pass |
| UI-08 | Switch title sort between ascending and descending | Changing sort direction changes article order | The two directions produced distinct display orders matching their API responses | Pass |
| UI-09 | Use the Comments navigation | Comments view opens and loads its collection | `/comments.html` rendered with pagination and the collection returned 200 | Pass |
| UI-10 | Submit an empty registration form | Required fields receive feedback | First name, last name, email and password displayed required-field feedback | Pass |
| UI-11 | Use malformed email on the registration form | Email receives format feedback | A valid-email message appeared and the form stayed open | Pass |
| UI-12 | Sign in with an incorrect password for a synthetic user | Login is rejected with a message | Login form displayed “Invalid username or password” | Pass |
| UI-13 | Open Articles from home at the Pixel 7 viewport | First card remains visible without horizontal overflow | Viewport and document width were both 412 CSS pixels | Pass |
| UI-14 | Open an article at the Pixel 7 viewport | Article detail and its title are visible | Detail route opened and rendered a title row | Pass |
| UI-15 | Sign in with the correct synthetic credentials | Account view opens and account controls appear | Browser opened `/welcome` and the menu greeted the test user | Pass |
| UI-16 | Sign out from the account page | Guest sign-in becomes available again | Browser returned to `/login/` and showed the guest Login entry | Pass |
| UI-17 | Register a valid synthetic user in the browser | Account is created through the registration form | UI submitted `POST /api/users` and received 201 with an ID | Pass |
| UI-18 | Open a seeded card and verify its title | Detail shows the selected article and agrees with the API | Card ID, rendered detail title and REST resource agreed | Pass |

## REST API

| ID | Scenario | Expected | Observed | Status |
| --- | --- | --- | --- | --- |
| API-01 | Get the article collection | HTTP 200 and a collection of articles | HTTP 200 with 59 seeded articles | Pass |
| API-02 | Get a seeded article by ID | Object includes matching ID, title and body | The seeded resource returned 200 with all fields | Pass |
| API-03 | Get a missing article by ID | HTTP 404 | HTTP 404 | Pass |
| API-04 | HEAD an existing and a missing article | HTTP 200 and 404 respectively, with empty bodies | The statuses matched and both bodies were empty | Pass |
| API-05 | Call the documented article search route with a matching title | HTTP 200 and the seeded match | HTTP 404 with `{}` in independent clients | Fail · [GAD-001](../bug-reports/GAD-001.md) |
| API-06 | Call the documented article search route with an unmatched query | HTTP 200 and an empty collection | HTTP 404 with `{}` | Fail · [GAD-001](../bug-reports/GAD-001.md) |
| API-07 | Repeat the matching query through the collection route used by the browser | HTTP 200 with the same seeded article | Browser collection route returned 200 and the matching ID | Pass |
| API-08 | Get the public comments collection | HTTP 200 with comments linked to articles | HTTP 200 with 227 seeded comments and article IDs | Pass |
| API-09 | Get a missing comment by ID | HTTP 404 | HTTP 404 | Pass |
| API-10 | Validate a session as a guest | HTTP 401 | HTTP 401 with a missing-token message | Pass |
| API-11 | Register a synthetic user | HTTP 201 and a new ID | Account was created with an ID | Pass |
| API-12 | Resubmit a registration with the same synthetic email | HTTP 409 | First pair returned two 201 responses. Six subsequent pairs returned 409 on resubmission | Observation · [OBS-01](observations.md) |
| API-13 | Sign in with an incorrect password | HTTP 401 | HTTP 401 and an incorrect-credentials message | Pass |
| API-14 | Sign in and validate the session with the issued token | Both operations return HTTP 200 | Token issuance and validation each returned 200 | Pass |
| API-15 | Submit a malformed email using the public registration API | HTTP 422 | HTTP 422 with “Invalid email” | Pass |
| API-16 | Create, retrieve and delete a synthetic comment | 201 on create, 200 on read and delete, 404 after deletion | All four statuses matched for the same comment ID | Pass |
| API-17 | Omit the required comment body | HTTP 422 | HTTP 422 with a missing-mandatory-field message | Pass |

**35 executed** · 32 passed · 2 failures linked to one confirmed defect · 1 inconsistent observation. The empty-results feedback note is recorded alongside a passing case. It adds no extra execution.
