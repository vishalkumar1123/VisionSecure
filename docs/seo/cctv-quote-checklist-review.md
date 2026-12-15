# VisionSecure Phase 1 Review

Review branch `feat/cctv-quote-checklist`, based on `87567f6`. This update covers Action Plan 01 and 02 in the competitor workbook.

| Action | Before | Review Build |
| --- | --- | --- |
| 01. CCTV quote checklist | The existing cost section explained the main factors in two paragraphs. | The same section has five checks covering cameras and recorder, recording storage, cabling and power, fitting and testing, and optional mobile viewing. The existing enquiry inputs appear once, beside the checklist. |
| 02. Four-camera FAQ link | The Pricing & Payment answer covered cost factors and quote inclusions. | Its existing answer now links to `#cctv-quote-checklist`. The matching FAQ structured data includes the visible link label through the existing formatter. |

The live pages and the local baseline both had the cost section and the four-camera answer before this change. [Live CCTV service](https://visionsecuretech.in/services/cctv-surveillance) · [Live FAQ](https://visionsecuretech.in/faq)

The existing Request a CCTV Quote button opens `/contact?service=cctv-surveillance`. The preview preselects **CCTV Surveillance**. `#cctv-quote-checklist` gives readers a direct link to the checklist within the service page.

## Changed Files

- `app/services/[slug]/page.tsx` contains the revised CCTV cost section, checklist and enquiry inputs.
- `components/faq-page-content.tsx` links the existing answer to the checklist. Native fragment navigation moves keyboard focus to the checklist heading.
- `docs/seo/cctv-quote-checklist-review.md` records the changes and the test results.

## Verification

| Check | Result |
| --- | --- |
| ESLint and `git diff --check` | Passed |
| TypeScript and production build | Passed in an isolated copy with fixture environment values. Next.js emitted a workspace-root warning about the preview copy’s nested lockfile. |
| Existing content, structured data and mocked enquiry tests | 13 passed |
| Existing CCTV browser tests | 3 passed. They covered service links, canonical on related-service navigation and browser history, and the mocked enquiry handoff. |
| FAQ link at 390 px | Touch opened Pricing & Payment and the four-camera answer. The link brought the checklist heading below the fixed header and the quote form selected CCTV Surveillance. |
| FAQ link at 1440 px | Enter opened the answer, Tab reached the link and Enter moved focus to the checklist heading below the fixed header. Quote preselection passed. |
| Rendered indexing audit | CCTV and FAQ returned HTTP 200 with one H1 and the expected production canonical on each. The audit passed for all 28 canonical public pages. |

## Review Links

- [CCTV quote checklist](http://localhost:3039/services/cctv-surveillance#cctv-quote-checklist)
- [FAQ](http://localhost:3039/faq). Open **Pricing & Payment**, then **How much does a 4-camera CCTV setup cost in Lucknow?**
- [CCTV quote form](http://localhost:3039/contact?service=cctv-surveillance)

## Owner Inputs for Later Actions

The workbook still records pending confirmation of the Maps listing and CID, PIN and office details, actual service coverage, and permission to use a real project example. Prices and terms, claims about service or brands, and the 28-day analytics baseline also await owner input. This branch is available as a local preview for review.
