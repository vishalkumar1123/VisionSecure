# VisionSecure Search Console coverage review

3 December 2026, IST · `feat/live-seo-keyword-audit`

The live checks found three broken aliases for the homepage. The review change adds a permanent redirect to the homepage and leaves the canonical homepage address at `https://visionsecuretech.in/`. The workbook’s 18 alternate rows represent 17 unique URLs. Each already points to the intended canonical page, either by redirect or by its canonical tag.

## Eight URLs from the 404 screenshot

| Reported URL or path | Fresh production response | Review action |
| --- | --- | --- |
| `visionsecuretech.in/home/` | `308` to `/home`, then `404` | Existing slash normalization now leads to the new `/home` redirect, then the homepage. |
| `www.visionsecuretech.in/home` | `308` to apex `/home`, then `404` | The application sends this alias to the apex homepage. If the hosting layer normalizes `www` first, the apex rule completes the redirect. |
| `visionsecuretech.in/home` | `404` | New `308` to `/`. |
| `visionsecuretech.in/_next/static/chunks/0aqeh0q-y0ssl.js` | `404` | Old build asset. Out of the sitemap. |
| `www.visionsecuretech.in/_next/static/chunks/0s0p5d06t7_hw.js` | `308` to same path on apex, then `404` | Old build asset. Out of the sitemap. |
| `visionsecuretech.in/_next/static/chunks/0udfo1jksf4-6.css` | `404` | Old build asset. Out of the sitemap. |
| `visionsecuretech.in/privacy-policy` | `404` | Pending the approved policy text or a verified equivalent URL. Old footer links exist in history, but an approved policy was not found in the repo. |
| `visionsecuretech.in/?page_id=2199` | `200`, homepage with the root canonical | The reported 404 is historical. The ID’s original content could not be verified, so the current response was preserved and no legacy content mapping was added. |

The build-asset rows in the screenshot include deployment query strings. The live check requested the full URLs. The 28 current sitemap pages had zero links to the retired paths and referenced 30 current JavaScript or CSS assets. All 30 returned `200`. [Google’s guidance on moved and removed URLs](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors)

## Workbook alternate URLs

| Workbook rows | URL examples and count | Verified live behavior |
| --- | --- | --- |
| `Table!A2`, `A5`, `A7:A8` | Four `/contact?service=` variants for Home Automation, CCTV Surveillance, Networking Solutions and the canonical CCTV slug | Each returns `200` with a single canonical to `/contact`. The query still prefills the form. |
| `Table!A3:A4`, `A6` | Two unique homepage queries `?s=%7Bsearch_term_string%7D` and `?feed=rss2`. The search template appears twice. | Each returns `200` with the homepage canonical. Neither query is in current internal links or the sitemap. |
| `Table!A9:A19` | 11 `www` service URLs covering CCTV, Access Control, Emergency Alarm, Server, Glass Break Alarm, LAN, Attendance, Wi-Fi, Smart Locks, Home Automation and AMC | Each permanently redirects to its matching apex page. Each destination returns `200` with a single self-canonical. |

“Alternate page with proper canonical tag” is the expected status for a duplicate whose canonical points to the intended page. The clean Contact URL, service pages and homepage are the URLs to check in URL Inspection. [Google Page indexing report](https://support.google.com/webmasters/answer/7440203?hl=en)

## Sitemap to submit

Search Console → **Sitemaps** → **Add a new sitemap**. Use **`https://visionsecuretech.in/sitemap.xml`**, or enter **`sitemap.xml`** when Search Console already displays the site prefix. Reuse the existing entry if this same URL already shows **Success**. [Live sitemap](https://visionsecuretech.in/sitemap.xml) · [Google sitemap instructions](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

Both the live and review sitemap contain 28 intended canonical HTTPS URLs, including 13 service pages, the Blog hub and all seven articles. Redirects, query variants, old assets and private routes are outside the sitemap. The site continues to generate it from [`app/sitemap.ts`](../../app/sitemap.ts). [Verified XML copy](../../test-results/search-console-coverage/sitemap.xml)

After the redirect release, use **URL Inspection → Test live URL** on `/home`, `/home/` and `www.visionsecuretech.in/home`. Search Console’s displayed dates and counts update after Google recrawls. The issue-wide **Validate Fix** action covers the reported instances as a group. The missing privacy policy needs an owner-approved destination before it can be restored. [Search Console validation flow](https://support.google.com/webmasters/answer/7440203?hl=en#validation_flow)

## Evidence

- [Live responses, current assets and alternate URLs](../../test-results/gsc-coverage-live.json)
- [Review redirects, canonical checks and sitemap membership](../../test-results/search-console-coverage/local-checks.json)
- [Browser regression results](../../test-results/search-console-coverage-browser.json) · [Rendered public-page verification](../../test-results/recovered-seo-evidence/current-local-render-checks.json)

Lint and the production build, including TypeScript, passed. The focused Node suite passed 12 of 12 tests. The browser suite passed 8 of 8 tests, covering the new redirect and all seven article quote flows. The full rendered audit found 28 matching pages and no unresolved internal links or missing rendered assets.

During verification, Playwright cleared older local-only audit files from its default output directory. The current coverage evidence and keyword report evidence were regenerated. Some historical raw logs could not be recovered. The tracked reports remain available, and the Playwright output directory is now scoped to a subfolder.

Production checks were read-only. Search Console evidence came from the supplied export and screenshot. The revised redirect is prepared for review.
