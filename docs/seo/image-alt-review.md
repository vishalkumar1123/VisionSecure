# VisionSecure Image Alt Review

Reviewed 12 December 2026 IST on `feat/admin-glass-workspace`. The local production-build preview is available at [localhost:3038](http://localhost:3038/). This review did not deploy changes.

The "Filename and Alt Plan" sheet in `VisionSecure-Full-Site-Image-Alt-Audit (1).xlsx` supplied the planned wording. All 177 placement records matched the initial HTML from the live site and the baseline build by page path, placement, filename and current alt. The table uses workbook row numbers. The updated wording uses an ampersand in the descriptive alts where the workbook used "And". Nine rows use visually verified wording that corrects the original plan.

| Priority | Updated | Already Aligned | Total |
| --- | ---: | ---: | ---: |
| P1 | 29 | 0 | 29 |
| P2 | 36 | 0 | 36 |
| A11y | 39 | 17 | 56 |
| Keep | 0 | 56 | 56 |
| **Total** | **104** | **73** | **177** |

## P1 Before & After

Gallery thumbnail rows also cover the opened image, which uses the same description. Decorative video covers stay empty and their buttons and players have independent names.

| Row | Page | Placement & Current Filename | Before | Review Build |
| ---: | --- | --- | --- | --- |
| 7 | `/` | Hero #2 / `cctv-cameras-and-recorder.webp` | CCTV cameras and recording equipment illustration | Indoor & Outdoor CCTV Camera Models |
| 74 | `/gallery` | Hero #2 / `project-1.jpg` | Our Security Installation Gallery | Glass Office Building With Security Cameras Near The Roof |
| 75 | `/gallery` | Thumbnail and lightbox #3 / `IP_Camera_blog.png` | CP Plus IP CCTV Camera Installation | Outdoor Security Camera Mounted On A Fence Post |
| 77 | `/gallery` | Thumbnail and lightbox #5 / `network-rack-and-lan-cabling.webp` | Network equipment and cabling illustration | Wall-Mounted Network Cabinet With Cabling |
| 78 | `/gallery` | Thumbnail and lightbox #6 / `cctv-camera-system.webp` | CCTV camera equipment illustration | Wall-Mounted Dome CCTV Camera Beside An Equipment Box |
| 80 | `/gallery` | Thumbnail and lightbox #8 / `service-biometric.jpg` | Biometric Access Control System | Person Using A Biometric Access Terminal |
| 81 | `/gallery` | Thumbnail and lightbox #9 / `structured-cabling.webp` | Structured network cabling | Laptop In Front Of A Network Cabinet |
| 82 | `/gallery` | Thumbnail and lightbox #10 / `service-automation.jpg` | Smart Home Automation Solutions | Person Using A Tablet Beside A Wall-Mounted Smart Home Control Panel |
| 84 | `/gallery` | Thumbnail and lightbox #12 / `service-access.jpg` | Access Control & Secure Entry Systems | Person Holding An Access Card To A Door Reader |
| 104 | `/services/cctv-surveillance` | Hero #2 / `cctv-camera-system.webp` | `alt=""` | Wall-Mounted Dome CCTV Camera Beside An Equipment Box |
| 108 | `/services/biometric-attendance` | Hero #2 / `EsslBio.png` | `alt=""` | Two Biometric Attendance Terminals With Display Screens |
| 112 | `/services/access-control-system` | Hero #2 / `EsslDoor_Lock.png` | `alt=""` | Black Keypad Door Lock |
| 116 | `/services/networking-solutions` | Hero #2 / `network-rack-and-lan-cabling.webp` | `alt=""` | Wall-Mounted Network Cabinet With Cabling |
| 120 | `/services/wifi-mesh-networking` | Hero #2 / `Deco_M5.jpeg` | `alt=""` | Three White Mesh Wi-Fi Units |
| 124 | `/services/it-support-amc` | Hero #2 / `AMC.png` | `alt=""` | CCTV Maintenance Graphic With A Technician & Security Camera |
| 128 | `/services/server-networking-infrastructure` | Hero #2 / `service-networking.jpg` | `alt=""` | Server Rack With Blue & Yellow Network Cables |
| 132 | `/services/video-door-phone` | Hero #2 / `VideoDoor_Bell.png` | `alt=""` | Video Doorbell & Indoor Monitor Showing A Visitor |
| 136 | `/services/smart-door-locks` | Hero #2 / `EsslDoor_Lock.png` | `alt=""` | Black Keypad Door Lock |
| 140 | `/services/home-automation` | Hero #2 / `service-automation.jpg` | `alt=""` | Person Using A Tablet Beside A Wall-Mounted Smart Home Control Panel |
| 144 | `/services/speaker-solutions` | Hero #2 / `Ahuja_Speeker.webp` | `alt=""` | Public Address Amplifier With A Microphone & Wall Speakers |
| 148 | `/services/glass-break-alarm-system` | Hero #2 / `Glass_Break.jpg` | `alt=""` | Glass-Break Sensor Beside A Cracked Window |
| 152 | `/services/emergency-alarm-system` | Hero #2 / `EmergencyAlarm.jpeg` | `alt=""` | Red Panic Alarm Button Beside An Alarm Sounder |
| 156 | `/blog/how-to-choose-the-right-cctv-camera` | Article cover #2 / `cctv-cameras-and-recorder.webp` | How to Choose the Right CCTV Camera for Your Home | Indoor & Outdoor CCTV Camera Models |
| 160 | `/blog/biometric-attendance-vs-manual-attendance` | Article cover #2 / `EsslBio.png` | Biometric Attendance vs Manual Attendance: Which is Better? | Two Biometric Attendance Terminals With Display Screens |
| 164 | `/blog/top-5-home-automation-features` | Article cover #2 / `service-automation.jpg` | Practical Home Automation Features for Your Home | Person Using A Tablet Beside A Wall-Mounted Smart Home Control Panel |
| 168 | `/blog/understanding-ip-vs-analog-cctv` | Article cover #2 / `IP_Camera_blog.png` | Understanding IP vs Analog CCTV Systems | Outdoor Security Camera Mounted On A Fence Post |
| 172 | `/blog/fire-safety-tips-commercial-buildings` | Article cover #2 / `fire_smoke_blog.png` | Fire Safety Tips for Commercial Buildings | Ceiling-Mounted Detector With Visible Smoke |
| 176 | `/blog/benefits-of-access-control-systems` | Article cover #2 / `EsslDoor_Lock.png` | Benefits of Access Control Systems for Offices | Black Keypad Door Lock |
| 180 | `/blog/networking-structured-cabling-and-server-setup-guide` | Article cover #2 / `service-networking.jpg` | The Complete Guide to Structured Network Cabling and Server Room Setup | Server Rack With Blue & Yellow Network Cables |

## Verified Wording Corrections

| Workbook Rows | Image | What Is Visible | Applied Alt Text |
| --- | --- | --- | --- |
| 17, 59, 82, 140, 164 | `service-automation.jpg` | A seated person uses a handheld tablet beside a separate wall-mounted control display. | Person Using A Tablet Beside A Wall-Mounted Smart Home Control Panel |
| 20, 62, 152 | `EmergencyAlarm.jpeg` | The red control is labelled "PANIC ALARM" and appears beside a sounder. | Red Panic Alarm Button Beside An Alarm Sounder |
| 84 | `service-access.jpg` | A person holds a blue card to a door reader. | Person Holding An Access Card To A Door Reader |

The Home Automation and Emergency Alarm service cards and heroes share their descriptions within the service catalogue. The Home Automation blog cover, Gallery photo and matching carousel images use the same description of the tablet photo. The separate Home slider graphic has its own description of the smart-home diagram.

Empty alt is intentional on decorative and redundant placements, including Gallery video covers, blog index cards with descriptive links, and the independently named assistant launcher. The before column records the original empty alt on service heroes. Each of the 13 service heroes now has a descriptive alt.

Gallery labels still distinguish example systems and illustrations. The prior video and thumbnail trigger labels are retained, including the CP Plus label on the unbranded fence-post image. The Gallery project counter predates this review and remains unverified.

## Filenames and Image Delivery

- The 35 original URLs from "Asset Rename Map" returned HTTP 200 with image content types on production and the review build. The map marks 34 names for a future asset upload and one as keep. This review kept all existing URLs and extensions.
- The review build retained source URLs, responsive source sets, sizes, dimensions, loading and fetch priority for all 177 workbook placements. The initial Home hero kept eager loading, high fetch priority and `100vw` sizing.
- Before and after renders matched for Open Graph and Twitter images, image preload markup and JSON-LD on all 28 sitemap pages. All 14 unique slider image URLs found in the source, including images on later slides, returned HTTP 200 with image content types.

## Validation

| Check | Result |
| --- | --- |
| ESLint (`npm run lint`) | Passed |
| TypeScript (`npx tsc --noEmit --incremental false`) | Passed |
| Production build (`npm run build`) | Passed in an isolated preview copy using fixture configuration. Next.js reported a nested-lockfile workspace-root warning. |
| Content-quality and SEO enquiry regression tests | 7 of 7 passed, including mocked enquiry checks. |
| Sitemap render comparison | Same 28 canonical URLs. All 177 placements verified against the plan with the documented wording changes. |
| Chrome image and accessibility scan | 56 page views at 390 and 1440 px, 354 decoded image instances, zero broken images or missing alt attributes, zero unnamed links, buttons or tabs. Baseline had 29 unnamed carousel buttons at each viewport. |
| Slider alt text | At both widths, activated 12 slides across Home, Services and Contact and checked the exact rendered descriptions. The first Services and Contact slides retained decorative empty alt. |
| Initial audit homepage regression suite | 19 of 19 passed on the baseline and first review build. |
| Gallery interactions | At both widths, seven thumbnails and their opened images decoded with the expected alt, four videos loaded native controls with named players, and all 11 opening controls recovered focus on Escape. All seven carousel controls had accessible names. |
| Initial audit blog interactions | At both widths, checked eight index placements and all seven article covers, seven named article card links, six named carousel controls, working previous and next controls, and the fire-safety illustration caption. |

## Review the Preview

-[Homepage](http://localhost:3038/) for the first CCTV frame, named service links and assistant launcher.
- [Service Directory](http://localhost:3038/services) and [CCTV Service](http://localhost:3038/services/cctv-surveillance) for card and hero text.
- [Gallery](http://localhost:3038/gallery) for thumbnail, lightbox and video controls.
- [Blog](http://localhost:3038/blog) and [Fire Safety Article](http://localhost:3038/blog/fire-safety-tips-commercial-buildings) for decorative index images and the article cover caption.
