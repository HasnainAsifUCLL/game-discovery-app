# Test results: profile-and-setup

Runs of 31 December 2026 on the web version (`npm run web` and `npx cypress run`).

| Test case | Where | Result |
| --- | --- | --- |
| TC-83 (`unit/profileStats.cy.ts`) | Machine | Passed (3 of 3) |
| TC-84 (`settings.cy.ts`) | Web | Passed |
| TC-85 to TC-87 (`setup.cy.ts`) | Web | Passed (3 of 3) |
| **All specs together** (`npx cypress run`, branch `feature/profile-and-setup`) | Web and machine | **Passed: 80 of 80** (61 end-to-end and 19 unit tests) |
| TC-88 on the phone | Phone | Not done yet (after the new APK) |
