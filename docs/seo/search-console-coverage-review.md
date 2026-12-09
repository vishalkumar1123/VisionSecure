# VisionSecure Search Console coverage review

## 8 December 2026, IST · `feat/dec8-indexing-review`

The new Search Console export reports **Crawled – currently not indexed** for 11 URLs under **All known pages**. The latest row in `Chart.csv` records 11 on 4 December. `Table.csv` lists two sitemap pages, four retired JavaScript assets, one active font and four legacy URL variants. Read-only production requests on 8 December found that both sitemap pages return `200`, have one self-canonical and allow indexing. Public responses cannot show whether Google has selected a canonical or indexed a page. [Google Page indexing report](https://support.google.com/webmasters/answer/7440203?hl=en)

### Disposition of all 11 exported URLs

Paths below use `https://visionsecuretech.in` unless the `www` host is shown. Asset requests included the full deployment query from the export.

| URL or path | Last crawled | Live response and action |
| --- | --- | --- |
| `/services/speaker-solutions` | 5 Dec | `200`, one self-canonical, in sitemap. Replace the generic technology diagram with a PA signal-flow explanation. Inspect this exact public URL in Search Console. |
| `/projects` | 5 Dec | `200`, one self-canonical, in sitemap. Replace unverified portfolio claims with clearly labelled planning examples. Inspect this exact public URL in Search Console. |
| `/_next/static/immutable/media/83afe278b6a6bb3c-s.p.45535valc9rzk.woff2` | 1 Dec | `200`, `font/woff2`, referenced by the current homepage. Keep available as a font. |
| `www.visionsecuretech.in/?page_id=2199` | 17 Oct | `308` to equivalent apex URL, then `200` with the homepage canonical. The original WordPress destination remains unverified. |
| `www.visionsecuretech.in/?page_id=2201` | 16 Oct | `308` to equivalent apex URL, then `200` with the homepage canonical. The original WordPress destination remains unverified. |
| `/_next/static/chunks/0sb--4j2zm4vj.js?dpl=dpl_BLeFWuGyBcBcpGNmSxZ31LPV4Y2v` | 15 Sep | `404`, retired deployment asset. None of the 28 current sitemap pages reference it. |
| `/blog?search=%7Bsearch_term_string%7D` | 14 Sep | `200` with the clean `/blog` canonical. The old `SearchAction` exposed this template. The current site no longer emits or links to it. |
| `/_next/static/chunks/1860zsbcg5z1o.js?dpl=dpl_4BjxoNXBofeGUPiLjxK4beED9tTU` | 2 Sep | `404`, retired deployment asset. None of the 28 current sitemap pages reference it. |
| `/?page_id=2201` | 16 Jul | `200` with the homepage canonical. The original WordPress destination remains unverified. |
| `/_next/static/chunks/0~4498qfmsnlf.js?dpl=dpl_44KR1tU43axZKccvDJMnhYchK1s5` | 1 Jul | `404`, retired deployment asset. None of the 28 current sitemap pages reference it. |
| `/_next/static/chunks/16ett-j3gqq5u.js?dpl=dpl_44KR1tU43axZKccvDJMnhYchK1s5` | 1 Jul | `404`, retired deployment asset. None of the 28 current sitemap pages reference it. |

The four retired asset paths have no equivalent in the current deployment. Their `404` responses are appropriate. The three December 3 `/home` aliases now resolve to the live homepage through permanent redirects. The December 3 `/privacy-policy` URL still needs approved policy text or a verified replacement. [Google guidance on removed URLs](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors)

### Workbook changes for review

| Page | Before | Review change |
| --- | --- | --- |
| `/services/networking-solutions` | Title and H1 `LAN networking and structured cabling in Lucknow`. The description starts with the same phrase. | Apply the proposed workbook title `LAN Networking & Structured Cabling in Lucknow \| VisionSecure`, H1 `LAN Networking & Structured Cabling in Lucknow` and description `Plan office LAN networking and structured cabling in Lucknow. Discuss cable routes, network points, labelling and the tests included at handover.` Keep the Hindi translation and existing LAN scope answers. |
| `/projects` | Completed-project examples, totals, location claims and images had no verified attribution. | Show illustrative site-planning examples, CCTV and LAN handover checks with contextual links, and the existing quote and WhatsApp actions. Keep the hero, one H1 and the existing page metadata. |
| `/services/speaker-solutions` | The generic smart-technology diagram showed a connection, smart devices and smartphone control. | Show how audio sources, amplification, cabling and speaker zones connect. Keep the existing PA buyer answer, scope and service-prefilled quote. |
| `/services` and the 13 service details | The directory repeated a category label on each card. The shared detail diagram could render headings such as “One coordinated access control system system.” | Group the directory cards under four category H2s with the existing filters and destinations. Use service-specific equipment headings without repeating “system.” |
| `/` in Hindi | The baseline browser test reproduced the English heading remaining after selecting Hindi. The translation lookup still expected the previous homepage heading. | Update the Hindi lookup to match the current heading. The English H1 and homepage metadata are unchanged. |

Source worksheets: **Start Here**, **Titles H1 and Descriptions** (Networking row 17), **H2 and Answer Plan**, **Mobile Speed** and **SEO GEO AEO Checklist** in `VisionSecure-SEO-GEO-AEO-Mobile-Master.xlsx`. The Keyword Map was used for coverage review. Existing CCTV, AMC, Attendance, Networking and FAQ answers already cover their proposed topics. Style-only metadata and optional meta-keyword cleanup were deferred. No keyword tags were added. The review does not introduce new routes, canonicals, sitemap entries, robots rules or business facts.

Changed code: [page metadata](../../lib/seo-pages.json), [Hindi translation](../../lib/translations.ts), [services directory](../../components/services-page-content.tsx), [service page template](../../app/services/%5Bslug%5D/page.tsx), [service diagram](../../components/service-technology-visual.tsx), [Projects hero](../../components/projects-hero-slider.tsx) and [Projects content](../../components/projects-page-content.tsx).

### Sitemap and owner checks

- Use the existing **`https://visionsecuretech.in/sitemap.xml`** entry in Search Console. The live sitemap has 28 unique intended HTTPS URLs, including 13 services and seven articles. All 28 returned `200` with a single self-canonical. Keep the existing sitemap entry if it shows **Success**. [Live sitemap](https://visionsecuretech.in/sitemap.xml)
- Use URL Inspection for `/projects` and `/services/speaker-solutions`. Record the Google-selected canonical and last crawl. Run **Test Live URL** after any approved release. Keep the font, retired assets and legacy URL variants outside the sitemap. Search Console settings and indexing requests were left to the owner. [Google URL Inspection](https://support.google.com/webmasters/answer/9012289?hl=en)
- Confirm the correct Google Maps listing from the verified business profile, the PIN (`227107` or `226101` in earlier records), visitor policy and public business details. Supply an attributable Lucknow CCTV or LAN project, customer consent, approved photos and verified scope for a publishable case study. Approve the privacy policy or identify the equivalent destination before restoring that URL. Search Console, GA4, Google Business Profile and backlink outreach remain account-side work.

### Mobile diagnosis

The workbook’s 7 December PageSpeed screenshot shows mobile score **75**, LCP **5.5 s**, FCP **1.6 s**, TBT **140 ms** and CLS **0**. The workbook records a quota response (`429`) for its fresh PageSpeed request. Production HTML on 8 December exposed Vercel deployment ID `dpl_HLMxEEWcW4Uw8xqfKm9BHzurVRMC`. The Git commit behind that deployment could not be verified from the public response. The review branches from local commit `907ef1f`.

Fresh read-only Chrome 148 screening used 390 × 844, DPR 2, cache disabled, 150 ms latency, 1.6 Mbps down and 4× CPU slowdown. Third-party, API and non-GET traffic was blocked. Three successful runs per route gave median LCP **4.25 s** (Home), **3.52 s** (CCTV) and **3.50 s** (Networking). One CCTV connection reset was retried. Home used the 14,357-byte hero image, with median image request delay **297 ms**, transfer **1,252 ms** and render delay **2,251 ms**. Networking used the 16,959-byte hero, with corresponding medians **240 ms**, **1,307 ms** and **1,707 ms**. All nine successful runs recorded CLS 0. The three hero images and quote destinations rendered with JavaScript disabled. Each live hero had one matching responsive preload.

These samples point to time between image completion and paint. The first-image preload and font files already match between the local builds. The two homepage stylesheet bodies total 214,318 bytes before and 214,251 bytes after, measured uncompressed on disk. Isolating the cause of paint delay would require a controlled CSS, font or script experiment. The review keeps current hero priority, slider behavior, analytics consent and timing. A fresh Lighthouse score, Speed Index, TBT and a saved filmstrip remain unverified.

The local before/after comparison used the same Chrome 148.0.7778.179, mobile profile above and a 1440 × 900 desktop control at 40 ms latency, 10 Mbps and no CPU slowdown. Each build had three cold browser runs per route and profile after warming the image optimizer. The two builds ran in consecutive batches with separate 8.5-second observation windows. Values are independently computed medians in milliseconds.

| Profile and page | FCP before → after | LCP before → after | TTFB / image request delay / transfer / render delay before → after |
| --- | ---: | ---: | --- |
| Mobile Home | 1,868 → 4,016 | 3,412 → 4,016 | 34 / 377 / 518 / 2,464 → 24 / 300 / 526 / 3,179 |
| Mobile CCTV | 2,724 → 2,532 | 2,724 → 2,532 | 19 / 303 / 746 / 1,610 → 15 / 287 / 738 / 1,471 |
| Mobile Networking | 3,160 → 2,752 | 3,160 → 2,752 | 35 / 298 / 611 / 2,206 → 17 / 294 / 634 / 1,809 |
| Desktop Home | 744 → 628 | 7,748 → 7,692 | 31 / 7,026 / 97 / 617 → 17 / 6,966 / 99 / 594 |
| Desktop CCTV | 576 → 516 | 576 → 516 | 16 / 174 / 207 / 197 → 16 / 110 / 208 / 174 |
| Desktop Networking | 688 → 484 | 688 → 484 | 27 / 187 / 196 / 277 → 17 / 106 / 201 / 162 |

Mobile Home LCP increased by 604 ms at the median, with overlapping sample ranges (2,364–5,868 ms before and 3,560–4,096 ms after). Image bytes were identical and the request started sooner in the review. Keep render delay on the watch list and rerun on a stable preview before attributing the difference to this change. The final desktop Home LCP candidate was the second, auto-rotated Networking slide on every run. The first CCTV slide's median paint candidate was 744 → 628 ms. Mobile CLS was 0 and desktop CLS stayed below 0.006 in both builds. No popup appeared within the measured windows. The Chrome measurements are local lab observations from the review build before the Hindi heading correction. [Before trace data](../../test-results/dec8-lcp-before.json) · [After trace data](../../test-results/dec8-lcp-after.json)

### Verification and review

- Lint, standalone TypeScript and the isolated production build passed. The focused Node suite passed **14 of 14** checks, including enquiry validation, duplicate protection, shared business schema and analytics isolation. The preview used local placeholder configuration.
- The final Playwright run passed **53 of 53** checks. It covers quote preselection, scope jumps, canonical navigation and browser history across service pages, all seven blog quote links, homepage navigation and slider, Hindi heading, and mocked enquiry outcomes. [Playwright run status](../../test-results/dec8-browser-final/.last-run.json)
- Focused browser checks passed at 390, 768 and 1440 px for the Projects filters, four service categories, Networking metadata and speaker diagram. One local phone click and one local WhatsApp click each recorded a single event. The browser intercepted the external actions.
- The final rendered audit matched the title, description, canonical, one H1 and shared LocalBusiness identity on all **28 public pages**. The internal link and image checks found zero unresolved public links and zero missing rendered assets. The indexing audit checked three `www` URL variants and six private-route exclusions. Sitemap and robots output match the local baseline. [Rendered audit](../../test-results/dec8-review-build/docs/seo/local-render-checks.json) · [Indexing audit](../../test-results/dec8-indexing-audit.json)
- Review the local production preview at [Projects](http://localhost:3034/projects), [Speaker Solutions](http://localhost:3034/services/speaker-solutions), [Networking](http://localhost:3034/services/networking-solutions) and [Services](http://localhost:3034/services). The review branch is local. Production, Search Console, Google Business Profile and enquiry records were untouched.

## 3 December 2026 historical review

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
