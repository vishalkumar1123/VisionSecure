# VisionSecure keyword placement report

3 December 2026, IST · `feat/live-seo-keyword-audit` · [Verified local build](http://localhost:3032/)

All five Home meta keywords match the workbook’s spelling, capitalization and target URL. Across the 28 public pages, 10 pages have one page-specific `meta keywords` tag each. Their 52 phrases match the latest workbook exactly and each phrase belongs to the page that emits it. The other 18 pages cover their assigned topics through titles, headings and content. This audit required no metadata edits.

The workbook’s **Action List** row 10 retires the obsolete shared tag. Its **Keyword Map** identifies one primary and eligible supporting phrases for individual pages. The 52 current phrases comprise 10 `Primary / Start here` entries and 42 `Supporting / Selectively use` entries. Google ignores the meta keywords tag for web ranking, so the visible placements below show how the topics are covered for customers. [Google Search Central](https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag)

## Home keywords and visible placement

These are the exact five values in the quoted Home tag. The last column shows where each topic appears in customer-facing language. Workbook row numbers refer to the **Keyword Map** tab.

| Exact Home meta keyword | Workbook row and role | Where the topic appears on Home |
| --- | --- | --- |
| Security and Networking Solutions in Lucknow | 6 · Primary | Main H1 “Security, Networking & Smart Solutions in Lucknow” and the security and networking planning section. |
| Security System Installation Lucknow | 11 · Supporting | CCTV installation hero and the **CCTV Installation Planning** link to `/services/cctv-surveillance`. |
| Home and Office Security Solutions Lucknow | 8 · Supporting | Property planning copy and the CCTV and access-control service cards for customer installation needs. |
| Office Networking Solutions Lucknow | 9 · Supporting | Networking service card and **LAN & Structured Cabling** planning link to `/services/networking-solutions`. |
| Smart Home Installation Lucknow | 13 · Supporting | Home Automation service card explains lighting and compatible devices, linking to `/services/home-automation`. |

The lists were first introduced in commit `36b8055`. Home reads its list through [`pageMetadata()`](../../lib/seo.ts) from [`lib/seo-pages.json`](../../lib/seo-pages.json). The visible wording comes from [Home](../../app/page.tsx), the [slider copy](../../lib/home-slides.ts) and [service cards](../../components/services-section.tsx).

## Exact meta keywords on the nine other pages

Phrases and workbook rows are shown in the same order as the rendered tag. The first phrase in each list is the page’s primary.

| Service and URL | Exact meta keywords | Keyword Map rows |
| --- | --- | --- |
| CCTV · `/services/cctv-surveillance` | CCTV Camera Installation in Lucknow, IP Camera System Setup Lucknow, Home CCTV Camera Installation Lucknow, Shop CCTV Camera Installation Lucknow, Outdoor CCTV Installation Lucknow, CCTV Remote Viewing Setup Lucknow | 50, 117, 107, 139, 129, 87 |
| Attendance · `/services/biometric-attendance` | Biometric Attendance Installation in Lucknow, Office Biometric Attendance in Lucknow, Face Attendance System for Offices Lucknow, Fingerprint Attendance System Setup Lucknow, Biometric Attendance System for Schools Lucknow | 276, 299, 292, 295, 285 |
| Access Control · `/services/access-control-system` | Access Control System Installation in Lucknow, Access Control Installation Lucknow, RFID Door Access Setup Lucknow, Biometric Door Entry System Lucknow, Door Access Control Installation Lucknow | 589, 591, 602, 593, 595 |
| LAN · `/services/networking-solutions` | LAN Networking and Structured Cabling in Lucknow, Networking Solutions in Lucknow, LAN Networking Services Lucknow, Structured Cabling Services Lucknow, Office Network Setup in Lucknow | 380, 393, 388, 401, 397 |
| Wi-Fi · `/services/wifi-mesh-networking` | Wi-Fi and Mesh Network Installation in Lucknow, Mesh Wi-Fi Installation in Lucknow, Multi-Floor Wi-Fi Setup in Lucknow, Office Wi-Fi Setup in Lucknow, Wi-Fi Access Point Installation in Lucknow | 661, 664, 671, 672, 677 |
| AMC · `/services/it-support-amc` | CCTV and IT Maintenance in Lucknow, CCTV AMC in Lucknow, CCTV Maintenance in Lucknow, IT Support AMC Lucknow, Onsite IT Support in Lucknow, DVR and NVR Maintenance Lucknow | 488, 492, 495, 500, 503, 497 |
| Server · `/services/server-networking-infrastructure` | Server Room Setup in Lucknow, Comms Room Setup in Lucknow, Network Rack Setup in Lucknow, Patch Panel Installation Lucknow, Server and Network Infrastructure Setup Lucknow | 729, 731, 734, 736, 737 |
| Home Automation · `/services/home-automation` | Home Automation Installation in Lucknow, Smart Home Setup Lucknow, Smart Lighting Control Setup Lucknow, Smart Lighting Retrofit in Lucknow, Smart Switch Installation in Lucknow | 869, 878, 879, 881, 883 |
| Speakers · `/services/speaker-solutions` | PA System and Speaker Installation in Lucknow, Commercial Speaker Installation Lucknow, PA Speaker System Installation Lucknow, Public Address System Installation in Lucknow, School Announcement Speaker System Lucknow | 924, 928, 930, 934, 935 |

## Visible keyword use across all 28 public pages

The table records the primary topic assigned by the workbook and a verified place where the customer can see it. The first numeric column refers to the **Page Audit** tab. Customer-facing text sometimes uses a natural variant of the workbook phrase.

| Page | Audit row | Workbook primary topic | Visible placement |
| --- | --- | --- | --- |
| `/` | 6 | Security and Networking Solutions in Lucknow | H1 and planning section. Contextual links cover CCTV planning, LAN, attendance, access control, Wi-Fi and AMC. |
| `/about` | 13 | VisionSecure Smart Technologies Lucknow | “About VisionSecure Smart Technologies” H1 and service family overview. |
| `/services` | 14 | Security and IT Installation Services in Lucknow | Lucknow services H1 and linked cards for security, connectivity and smart technology. |
| `/contact` | 7 | VisionSecure Lucknow Contact | Lucknow contact H1, requirement form and service selector. |
| `/projects` | 15 | Security and Networking Projects Lucknow | “VisionSecure projects” H1. New project evidence is pending owner approval. |
| `/gallery` | 21 | Security and Technology Gallery | Gallery H1 and “Our Installation Gallery” section. |
| `/faq` | 22 | Security Installation and Maintenance FAQs | H1 and customer questions about CCTV, attendance, networking and maintenance. |
| `/blog` | 16 | Security and Networking Guides | H1 and guide cards, including home CCTV selection and home automation. |
| `/services/cctv-surveillance` | 8 | CCTV Camera Installation in Lucknow | H1, installation scope and “What Affects CCTV Installation Cost in Lucknow?” Camera selection, recording storage and remote viewing appear in the copy. |
| `/services/biometric-attendance` | 9 | Biometric Attendance Installation in Lucknow | H1, setup scope and “Fingerprint vs Face Recognition Attendance.” The scope covers enrolment, shifts and reports. |
| `/services/access-control-system` | 12 | Access Control System Installation in Lucknow | H1, door access scope and single-door vs multi-door section. Readers, entry permissions and logs are covered. |
| `/services/networking-solutions` | 10 | LAN Networking and Structured Cabling in Lucknow | H1 and “What You Get With an Office LAN Installation.” Covers cable routes, labelled points and handover checks. |
| `/services/wifi-mesh-networking` | 17 | Wi-Fi and Mesh Network Installation in Lucknow | H1 and “Mesh Wi-Fi vs Wired Access Points.” Covers floors, weak-signal rooms and placement. |
| `/services/it-support-amc` | 11 | CCTV and IT Maintenance in Lucknow | H1 and “CCTV AMC in Lucknow.” Covers recording and playback checks, agreed visits and exclusions. |
| `/services/server-networking-infrastructure` | 18 | Server Room Setup in Lucknow | Server infrastructure H1 and server room scope. Covers rack planning, power, ventilation, patch panels and a link to the cabling guide. |
| `/services/video-door-phone` | 19 | Video Door Phone Installation in Lucknow | H1 and “Wired vs Wi-Fi Video Door Phones.” Covers entrance wiring and indoor display placement. |
| `/services/smart-door-locks` | 20 | Smart Door Lock Installation in Lucknow | H1 and “Will a Smart Lock Fit My Existing Door?” Covers fit, entry methods and backup access. |
| `/services/home-automation` | 23 | Home Automation Installation in Lucknow | H1 and “Existing Flat Retrofit vs New-Home Wiring.” Covers compatible lighting, switches and existing wiring. |
| `/services/speaker-solutions` | 24 | PA System and Speaker Installation in Lucknow | H1 and “PA Announcements vs Background Music.” Covers announcement zones and audibility. |
| `/services/glass-break-alarm-system` | 25 | Glass Break Alarm Installation in Lucknow | H1 and alarm-panel compatibility section. Covers detector position and glass type. |
| `/services/emergency-alarm-system` | 26 | Emergency Alarm System Installation in Lucknow | H1 and “How Will an Emergency Alert Reach Your Team?” Covers activation, alert coverage and testing. |
| `/blog/how-to-choose-the-right-cctv-camera` | 27 | How to Choose CCTV Cameras for Home | Article H1 and camera style, lighting, recording and remote viewing sections. Links to CCTV and AMC. |
| `/blog/biometric-attendance-vs-manual-attendance` | 28 | Biometric Attendance vs Manual Attendance | Article H1 and sections on logging, device selection and reporting. Links to the Attendance service. |
| `/blog/top-5-home-automation-features` | 29 | Practical Home Automation Features | Article H1 and Smart Lighting, Smart Door Locks and Video Door Phones sections. Links to Home Automation. |
| `/blog/understanding-ip-vs-analog-cctv` | 30 | IP Cameras vs Analog CCTV | Article H1 and sections comparing analog DVR and IP NVR setups. The quote flow selects CCTV. |
| `/blog/fire-safety-tips-commercial-buildings` | 31 | Fire Safety Tips for Commercial Buildings | Article H1 and fire-safety sections. The Emergency Alarm link explains the separate general alert scope. |
| `/blog/benefits-of-access-control-systems` | 32 | Benefits of Office Access Control | Article H1 and electronic entry discussion. The service link covers doors, readers and access logs. |
| `/blog/networking-structured-cabling-and-server-setup-guide` | 33 | Structured Network Cabling Planning Guide | Article H1 and cable routing, labels, racks, testing and handover sections. The quote flow selects Networking Solutions. |

## Verification

- Read the current attached workbook directly and checked the **Action List**, **Page Audit** and **Keyword Map** rows.
- Compared all 28 rendered local sitemap pages with the repository and workbook. All 52 phrases were exact matches on the intended URL and unique across the checked meta lists. The remaining 18 routes returned zero keyword tags. All 28 returned one matching production canonical.
- Check a page locally with **View Page Source** and search for `name="keywords"`. For the visible placement, open the corresponding heading or service card listed above.

[Local page-by-page verification evidence](../../test-results/keyword-placement-evidence.json) · [Previous live comparison and release status](live-seo-keyword-audit-review.md)
