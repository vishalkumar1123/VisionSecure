# VisionSecure live SEO keyword audit

3 December 2026, IST · Review branch `feat/live-seo-keyword-audit` · [Local production build](http://localhost:3032/)

The workbook’s **Action List** set the order of work. The **Page Audit** and **Link Plan** identified content and links to check against current code and live HTML. The **Keyword Map** informed visible wording. Existing quote routing, Projects navigation, CCTV quotation factors, LAN handover, AMC exclusions and the biometric shift example were already in the branch and were carried into this review.

## Production compared with the review build

| Check | Production when checked | Review build |
| --- | --- | --- |
| Public sitemap | 28 URLs, including the Blog hub and all seven articles. All entries returned 200. | Same 28 unique URLs. The route inventory is eight main pages, 13 services and seven articles. All 28 rendered. |
| Canonicals and crawl rules | One matching canonical per page, with public pages indexable. | All canonical destinations match production. `robots.txt` matches production. Quote variants canonicalize to `/contact`. |
| Shared meta keywords | All 28 pages returned `CCTV camera,Security systems,Biometric attendance,Access control,Home automation,Surveillance,India`. | The shared list is absent from all 28 pages. Ten pages retain existing, individually configured keyword lists. |
| Home | Security, networking and smart solutions remain the main heading. Planning uses sentence-case wording. | The title and main heading remain as published. The planning heading and six workbook-aligned link labels use Title Case. |
| Footer | The audited live pages lacked a Projects link in the footer. | The branch’s existing Projects link opens `/projects`, which is already in the sitemap. |
| Structured data | One LocalBusiness entity per page and Service markup on the 13 service details. | The local render verified the same structured-data coverage and one H1 per public page. |
| Blog quote links | The seven articles used a total of 10 display-name query links. | Quote links use canonical service slugs. Contact still accepts display-name query values. |

The Home build has the existing five Title Case keyword values. They are **Security and Networking Solutions in Lucknow**, **Security System Installation Lucknow**, **Home and Office Security Solutions Lucknow**, **Office Networking Solutions Lucknow** and **Smart Home Installation Lucknow**. [Google’s supported meta tags documentation](https://developers.google.com/search/docs/crawling-indexing/special-tags#unsupported-tags-and-attributes) covers how Google handles this tag.

Every eligible public route is already in the sitemap. The existing blog URLs qualify individually and the directory stays at `/blog`. The manifest contains clean HTTPS URLs. [Production sitemap](https://visionsecuretech.in/sitemap.xml) · [Production robots rules](https://visionsecuretech.in/robots.txt)

## Pages changed in this review

| Public path | Before | Review change |
| --- | --- | --- |
| `/` | Planning heading and linked phrases used sentence case. | Title Case planning heading and six clearer service labels point to CCTV, LAN, Attendance, AMC, Access Control and Wi-Fi. |
| `/blog` | Automation card referred to 2024 and five features. | Evergreen title and excerpt describe the three topics the article covers. |
| `/blog/biometric-attendance-vs-manual-attendance` | The article body ended with equipment examples. | Added a contextual Biometric Attendance link with staff-count, shift and reporting information to bring to an enquiry. |
| `/blog/top-5-home-automation-features` | The article had dated copy, overly specific package suggestions and broad capability claims. | Added device-specific planning guidance for lighting, door locks and video door phones, plus a Home Automation link. The existing article URL and canonical carry forward. |
| `/blog/fire-safety-tips-commercial-buildings` | Generic quote labels concealed the selected service. | The CTA names Emergency Alarms. The article link explains the scope of general alerts and directs building fire-safety questions to a qualified professional. |
| `/blog/benefits-of-access-control-systems` | The article ended with lock specifications. | Linked the Access Control service from guidance on doors, readers, users, records and exit requirements. |
| `/services/server-networking-infrastructure` | Planning copy linked the LAN service only. | Added the structured cabling guide as a next step for agreeing on drawings, labels and test reports. |

## Seven article quote flows

All values below follow `/contact?service=`. Chromium checked the quote links and selected service at 390 px and 1440 px. The suite also checked the previous display-name values and the clean Contact canonical.

| Article | Live value | Review value | Contact selection |
| --- | --- | --- | --- |
| Choose the Right CCTV Camera | `CCTV%20Surveillance` | `cctv-surveillance` | CCTV Surveillance |
| Biometric Attendance vs Manual Attendance | `Biometric%20Attendance` | `biometric-attendance` | Biometric Attendance |
| Home Automation Features | `Home%20Automation` | `home-automation` | Home Automation |
| IP vs Analog CCTV | `CCTV%20Surveillance` | `cctv-surveillance` | CCTV Surveillance |
| Fire Safety Tips for Commercial Buildings | `Emergency%20Alarm%20System` | `emergency-alarm-system` | Emergency Alarm System |
| Benefits of Access Control Systems | `Access%20Control%20System` | `access-control-system` | Access Control System |
| Structured Cabling and Server Setup | `Networking%20Solutions` | `networking-solutions` | Networking Solutions |

## Verification and cleanup

- `npm run lint`, `npx tsc --noEmit --incremental false`, and `npm run build` passed. The production build used isolated database and authentication placeholders.
- The focused Node content, structured-data and enquiry regression suite passed **12 of 12**, with mocked data and notifications.
- The focused browser suite passed **16 of 16**. It covered the article quote flows, workbook contextual links, Home links and the existing buyer guidance.
- The rendered audit checked **28 of 28** pages and **28** sitemap URLs, with zero reported mismatches, unresolved links or missing assets.
- Removed two generated review trees from Git tracking (**1,234 files**) along with the TypeScript incremental cache. The local copies remain on disk, including two duplicate archives that had been staged. `.gitignore` covers the generated paths.

Raw local evidence is saved under `test-results`, which is ignored by Git. [Fresh live snapshot](../../test-results/live-seo-baseline-2026-12-03.json) · [Page-by-page before and after](../../test-results/live-seo-audit-before-after.json) · [Browser results](../../test-results/live-seo-audit-browser.json) · [Rendered checks](../../test-results/live-seo-audit-render/docs/seo/local-render-checks.json)

## Pending owner checks

| Item | Confirmation needed |
| --- | --- |
| Google Maps listing and PIN | Confirm which verified listing to use. Existing URLs point to listing IDs ending **2384** and **0724**. Confirm the map pin, whether customers visit the address and whether the public PIN is **227107** or **226101**. Maps URLs are pending this decision. |
| Google Business Profile | Confirm address visibility, profile facts and service coverage against the verified listing. |
| Search Console | Check the sitemap’s last successful read and Google’s selected canonical and indexing status for Home, CCTV, LAN, Biometric and AMC. These are account-side checks. |
| New pages or project links | Provide an approved real project, photos and publishable details before adding a project article or a new sitemap entry. |

Review this branch locally before approving a release. Production was read only during the audit. Verification used local browser sessions and mocked enquiries.
