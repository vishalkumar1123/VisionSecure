# VisionSecure SEO Maps and AI Checklist Review

2 December 2026 · Local preview at [localhost:3031](http://localhost:3031/) · Review branch `feat/seo-maps-ai-review`

The seven blog articles now send contextual quote requests to Contact using the existing service slugs. The final checklist calls for the Maps links to be aligned after the verified listing is confirmed. The two listing IDs and the PIN discrepancy are recorded below for that confirmation.

## Blog quote changes

| Article | Main quote link before | Main quote link after | Service selected |
| --- | --- | --- | --- |
| Choose the Right CCTV Camera | `/contact?service=CCTV%20Surveillance` | `/contact?service=cctv-surveillance` | CCTV Surveillance |
| Biometric vs Manual Attendance | `/contact?service=Biometric%20Attendance` | `/contact?service=biometric-attendance` | Biometric Attendance |
| Top 5 Home Automation Features | `/contact?service=Home%20Automation` | `/contact?service=home-automation` | Home Automation |
| IP vs Analog CCTV | `/contact?service=CCTV%20Surveillance` | `/contact?service=cctv-surveillance` | CCTV Surveillance |
| Fire Safety Tips | `/contact?service=Emergency%20Alarm%20System` | `/contact?service=emergency-alarm-system` | Emergency Alarm System |
| Benefits of Access Control | `/contact?service=Access%20Control%20System` | `/contact?service=access-control-system` | Access Control System |
| Structured Cabling and Server Setup | `/contact?service=Networking%20Solutions` | `/contact?service=networking-solutions` | Networking Solutions |

The update replaces 10 display-name query links, including the in-article CCTV link and two extra cabling links. The seven contextual article-end enquiry links now use the same service selections. Generic site navigation continues to open `/contact`. Both the old encoded display names and the new slugs select the intended Contact form option. Both variants use the clean `/contact` canonical.

## Existing SEO work

- The generic shared meta-keywords field was already removed in the keyword review. The existing page-specific fields carry forward.
- The local render keeps 28 public URLs, one H1 per page, one shared LocalBusiness identity, and Service markup on the service pages.
- CCTV quote factors, AMC coverage and exclusions, LAN handover checks, and the biometric shift example are already present. The checklist’s visible-answer approach is covered by those sections.

## Owner decisions and follow up

| Checklist item | Current finding | Owner action |
| --- | --- | --- |
| 01 and 02 Maps | Home directions and the Contact information card use CID ending **2384**. The footer and embedded map use CID ending **0724**. The Contact hero uses a name and city search. | Open **View on Maps** in the verified profile account and share the confirmed listing URL and pin. Confirm whether customers visit the address and whether its PIN is **227107** or **226101**. Website alignment is pending that information. |
| 04 Search Console | The local sitemap and canonical checks passed. Google’s indexing verdict and selected canonical require Search Console access. | Record the sitemap’s last successful read and inspect clean URLs for Home, CCTV, LAN, Biometric and AMC. |
| 05 Project proof | The release adds no project record. | Provide one approved CCTV or office LAN job with permission to use photos, the property type, issue, agreed scope and handover checks. |
| 06 Buyer answers | Current service pages already cover the priority questions. | Share an approved example of LAN labels or test results if available. Confirm inclusions before publishing any price. |
| 07 Business Profile | Website hours and schema agree. Profile identity, categories, address visibility and service areas need owner-account verification. | Compare the profile with the verified business facts and use real photos and honest customer feedback. |
| Release and measurement | Changes are prepared for local review. | After an approved release, verify affected production pages and collect a comparable 28-day baseline for clicks, profile actions and qualified enquiries. |

## Checks completed

- Repository lint, standalone TypeScript and the default Turbopack production build passed with local database and authentication placeholders.
- Chrome passed 8 of 8 focused checks. The seven article flows verified exact service URLs, Contact selection at 390 px and 1440 px, old URL compatibility and clean Contact canonicals.
- The browser-independent render check passed 28 of 28 pages, with the same 28 sitemap URLs and zero unresolved internal links or missing rendered assets.
- The Node suite passed 12 of 12 checks. A controlled fixture saved the selected CCTV service with dashboard status `New` and dispatched a mocked notification with the same service and lead ID. The provider-failure fixture preserved the saved result.
- All 30 email test groups passed with mocked MongoDB and Nodemailer. Live notifications, profile changes, and release activity remain outside this local review.

[Local Chrome results](../../test-results/seo-maps-ai-blog-browser.json) · [28-page render evidence](../../test-results/seo-maps-ai-render/docs/seo/local-render-checks.json)
