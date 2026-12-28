# Help Center layout, instructional images, and update standards

**Effective:** 2026-11-17. Applies to the GitHub Pages site at `help.3damazing.com`.

## Purpose

Help should teach users **what to do next**, not force them to decode a large feature description. The November 17 design keeps every existing Help topic, groups articles by task, and provides a sample five-step illustrated Catalog guide at `catalog-add-item.html`.

## Authoritative application requirements

Read `3d-amazing-sales-manager-web/docs/PROJECT_INVARIANTS.md` in the app repository before changing claims about Catalog, pricing, types, categories, Practice, access, billing, Save, or navigation. Verify current labels from the actual app before creating illustrations or captions.

## Screenshot provenance and privacy — required before an image is described as a screenshot

1. Capture **real** app UI from a controlled Practice session at the current accepted app build and record the app commit SHA, browser/device, date, selected theme, and relevant screen/task.
2. Never publish real Business customers, receipts, names, contact information, paid transactions, processor IDs, email addresses, tokens, passwords, or an individual's account dashboard.
3. If a screenshot shows Practice sample names or amounts, verify they are synthetic and current. Prefer fresh fictional test data; do not rely on stale screenshots or earlier video captures after an interface redesign.
4. Crop to the minimum relevant control and include enough surrounding UI to make its location clear. Create separate iPhone examples only when actual positioning or workflow differs. Do not imply that a desktop crop represents a mobile screen.
5. Use `media/` and filenames such as `catalog-add-step-02-desktop-<commit>.webp` and `catalog-add-step-02-iphone-<commit>.webp`. Reference screenshots from the related step only, with accurate alt text and a plain-language caption; ensure the full-size link works.
6. Replace or remove the original **illustration/not screenshot** disclosure only when the image in that step is an actual reviewed capture. A schematic built from verified code may be useful but must be labeled **illustration**, never screenshot.
7. Keep compression and responsive widths sensible so images are legible at 320px and 390px; set width/height to minimize jumps and allow zoom. SVG diagrams are appropriate as temporary schematics but must remain original (do not copy Vellum artwork).
8. For any changed app screen: review the related Help article, screenshots, alt text, What’s New, Help search keywords, and desktop/iPhone acceptance. Do not claim the image was visually accepted merely because GitHub Actions passed.

## Current image inventory (2026-11-17)

The Catalog guide contains four **original, code-informed SVG diagrams**:
- `media/catalog-chooser.svg` — Add Item starting choices.
- `media/catalog-basic.svg` — required-first example for a self-made 3D print with Manual price.
- `media/catalog-costing.svg` — manual versus calculated pricing.
- `media/catalog-save.svg` — optional Category/SKU and distinct Save/Inventory actions.

**They are not captured screenshots.** The guide states this both before and with the images. Actual safe desktop and iPhone Catalog captures have not been verified or published as of this release.

## Navigation and compatibility

- The home page remains `index.html` and retains the existing top navigation and app-return behavior, including installed-app handling.
- `#help-search`, `#help-cards .card` and `data-search` remain part of the Help search contract; filtered topic groups hide when no link matches.
- Avoid invalid links and non-functioning decorative controls. Ensure all original topic links remain searchable and accessible.
- Maintain strong focus indicators, sensible link text, headings in order, mobile scrolling and reduced-motion preferences.
- Run `node --check script.js` and `node --test tests/*.test.mjs`, then verify GitHub Pages deployment. Manual browser/device visual review remains a separate milestone.

Vellum's public Help site provided structural inspiration: browse topics by task, concise steps, adjacent screenshots and links to related help. No Vellum assets or layouts are copied verbatim.

## Editorial structure for every Help article (November 17 revision)

The Help overview is a compact text-first directory. Individual articles use a readable, restrained long-form layout modeled on the useful principles of Vellum documentation (not its protected artwork):

1. Title and a short statement of what the task achieves.
2. A navigable **On this page** index (right side on desktop; collapsible on small screens).
3. Task instructions first, in the order the user will perform them. Move implementation history and troubleshooting after the primary task, rather than stacking release notes ahead of instructions.
4. Real screenshots **immediately after** the relevant action, cropped closely and captioned. Do not use a decorative screenshot at the top of an unrelated article.
5. Short accessibility-safe tips or cautions only when needed; avoid large banners and giant cards.
6. Related Help links at the end. Keep all previously published direct URLs, headings/anchors where externally linked, and Help return/Practice context behavior.

The shared `script.js` enhances the existing plain articles with navigable h2 anchors and related articles. The author-written `catalog-add-item.html` retains its five-step navigation. Do not treat automatic navigation as an editorial review of outdated content. Recheck instructions against the current application for every feature release.

## Screenshot capture backlog and acceptance

A real screenshot of the **public, unsigned-in** login screen was captured November 17, 2026. Authenticated Practice screenshots have not yet been captured. **Do not manufacture, recreate or relabel diagrams as actual screenshots.** Capture approved Practice UI before attempting the replacements below:

| Priority | Guide / location | Required visual | Review requirement |
|---|---|---|---|
| 1 | Add a Catalog Item / choice step | Actual Add Item chooser | Desktop + iPhone Safari, no personal data |
| 1 | Add a Catalog Item / Basic information | Required fields with Manual price | Desktop + iPhone Safari, verified current labels |
| 1 | Catalog & Pricing / costing | Actual self-made vs purchased product costing | Correct profile and purchase-cost basis |
| 1 | Add a Catalog Item / Save | Actual Save Item + distinct inventory operation | Do not imply saving receives stock |
| 2 | Quick Sale / transaction and receipt | Controlled Practice Quick Sale and synthetic receipt | No real sale or processor IDs |
| 2 | Create Invoice / draft and finalize | Practice Invoice flow | Draft/finalized states shown correctly |
| 2 | Payments / partial payment | Practice sample payment history | No real payment/customer data |
| 3 | Practice / workspace switching | Workspace selector and reset controls | Verify Practice isolation; no live reset |
| 3 | Settings / Appearance | Eight available themes in eligible test account | Do not expose account identifiers |
| 3 | Search / Settings & Features | Navigation and record results | Role and workspace restrictions visible |

Before publishing each image: record commit SHA, browser/version, device, capture date, theme, exact guide step, source Practice workspace, reviewer and acceptance result. Test links and mobile zoom. The four Catalog diagrams remain labeled **illustrations, not screenshots** until replaced by verified captures. If authenticated capture isn't available, publish accurate text with no image rather than fictional UI.

## Verified sign-in screenshot (2026-11-17)

- File: `media/sign-in-20261117-live-chromium.webp` (520 × 600, cropped from 1280 × 900 browser capture)
- Source: `https://app.3damazing.com/login` — public sign-in page, no account credentials or real customer data used
- Captured: 2026-11-17, ~18:51 UTC, Chromium 159 headless on Linux (desktop viewport)
- Verified live Vercel production deployment: `dpl_5AkNdEyqEXnPGV1EHaKDARMkqW6r`, app Git commit `d34d75b6b985e2299d1260d225062354467d5f1e`
- UI labels checked against `src/app/login/page.tsx`: **Email**, **Password**, **Sign in**, **Forgot password?**
- No signed-in or private data is visible. The screenshot is a real browser capture, not a generated illustration.
- iPhone Safari rendering is not yet accepted. Use this desktop screenshot only as a desktop example.


## November 17 follow-up: screenshots and workflow visuals

The Help Center provides **two real, public, unsigned-in app screenshots**:
- `media/sign-in-20261117-live-chromium.webp` — Sign in screen.
- `media/forgot-password-20261117-chromium.webp` — Password recovery screen (420×574 cropped from a Chromium desktop capture), captured from `https://app.3damazing.com/forgot-password` on 2026-11-17.

Both were checked against the live production deployment `dpl_5AkNdEyqEXnPGV1EHaKDARMkqW6r` at app commit `d34d75b6b985e2299d1260d225062354467d5f1e`. No sign-in or recovery request was submitted; no emails, credentials or business records were entered.

**All other added graphics are clearly labeled workflow diagrams, not app screenshots.** They describe the verified navigation and action sequence without pretending to reproduce authenticated screens:

- Customers: `guide-customer-workflow.svg`
- New Sale and Dashboard: `guide-sale-chooser.svg`
- Quick Sale: `guide-quick-sale-workflow.svg`
- Create Invoice: `guide-invoice-workflow.svg`
- Quotes: `guide-quote-workflow.svg`
- Payments: `guide-payment-workflow.svg`
- Reports: `guide-report-workflow.svg`
- Events: `guide-event-workflow.svg`
- Practice: `guide-practice-workflow.svg`
- Search: `guide-search-workflow.svg`
- Business Settings: `guide-settings-workflow.svg`
- Data Tools: `guide-backup-workflow.svg`
- Catalog stock: `guide-inventory-workflow.svg`

Appearance also includes eight HTML palette previews using the literal colors from `src/lib/appTheme.ts`, not a screenshot of the theme picker.

### Remaining authenticated screenshot coverage

Current, authentic screenshots of real app interfaces **must** be captured from a controlled Practice account before they replace any diagrams: Catalog chooser and required fields, Catalog inventory entry, Customers add/edit, New Sale chooser, Invoice draft, Quick Sale checkout, Quote conversion, Payments, Reports, Events, Search, Business Settings, Appearance, and Practice switching. Never use real Business data or create test sales in Business to obtain these captures. Verify each screenshot against the app build SHA and relevant device, crop appropriately, and keep clear alt text, captions and full-size links. iPhone Safari visual acceptance remains unverified until tested on an actual phone.

Support, FAQ, and Troubleshooting are reference pages; they should remain concise text-and-links unless a specific authentic screenshot makes a particular instruction clearer. Avoid adding decorative visuals.


## November 17 narrated acceptance review — correction

The user's 69-second Vellum comparison identified an overly wide distance between article content and its contents links, and prominent synthetic three-step drawings that did not resemble the actual application. The prior workflow diagram files remain in source history, but they are **not rendered in authenticated workflow Help pages**. The article body is now limited to roughly 580px, the contents column to 195px, with a 20px gap on wide screens. Non-login instructional illustrations are limited to 420px.

**Do not reintroduce generic diagrams to fill missing screenshot slots.** A signed-in app screenshot is acceptable only after reviewing the currently deployed code and capturing a controlled Practice session with no actual customer, invoice, payment, or account secrets. Required: real New Sale chooser, Catalog editor, Customers, Quick Sale, Invoice Draft, Payments, Reports, Settings, and Practice controls. Preserve the shorter text until these captures are available. No authenticated screenshots were available in this review; the public Sign In and Forgot Password captures remain real screenshots.

## November 17 second narrated Catalog review — page consistency, close-ups and videos

The 89-second comparison recording identifies three remaining issues: Catalog Help must look like the other Help articles (same white surface, simple underlined links and heading hierarchy); the contents list must be next to the text (not separated by unused article width); and full-panel images are unreadable at article size. The user also requested short instructional video support.

The Catalog article now uses a roughly 480px text column, 155–190px contents column and 18px gap on desktop; it stacks on narrow screens. The original four interface illustrations remain as source assets, but the page displays eight **focused crops of those illustrations**. These are explicitly **not screenshots**. Each crop shows a relevant choice or field beside its instruction. A tight crop is a temporary readability improvement, not a substitute for a genuine Practice screenshot.

### Instructional video support

GitHub Pages can serve short HTML5 tutorials, including MP4 or WebM, using native video controls and playsinline, with preload set to metadata. Provide descriptive captions/transcripts, a representative poster, and no automatic playback. Record from verified current 3D Amazing UI, preferably a controlled Practice workspace; avoid exposing real Business data, secrets, login tokens or customer details. Provide comprehensive tutorials for complete practical workflows, generally 2–4 minutes (longer when complexity warrants), alongside shorter quick-reference clips for individual actions. Provide equivalent written steps for both formats. Do not embed copyrighted Vellum instructional footage. Confirm mobile playback controls and responsive sizing. The user's comparison recording is review evidence, not a suitable public tutorial. **No authenticated tutorial video is published by this change.**

## Catalog capture update, November 17, 2026

The Add a Catalog Item guide and Catalog & Pricing overview now use captures from the live desktop Chromium app at /products in Practice — Sample Data. The 33-second captioned recording follows a new 4-inch Plant Pot – Sage from the chooser to save confirmation at $14.00. The two open lists were captured from the desktop so the browser-native menus are visible. The pricing-method close-up comes from reopening the saved example. The earlier illustration notes above describe previous releases.

## Authentic narrated Practice task videos — November 17, 2026

ChatGPT Work captured original **Practice — Sample Data** screen recordings and 18 supporting PNG screenshots in Dropbox at `/3D Amazing Debug/3D Amazing Help Videos`. The original assets remain in Dropbox unchanged. Ten short videos had no audio and were narrated with English synthesized speech and supplied with local English caption tracks as part of this release.

The ten narrated videos and 18 screenshots are served from public **Supabase Storage**, bucket `help-guides`, prefix `practice-20261117/`. Only the media assets are public; the original Dropbox folder is not publicly shared. The Supabase bucket does not grant anonymous uploads. Source filenames remain descriptive and were not replaced by created artwork.

Workflow IDs:
`customers-add-video`, `inventory-receive-video`, `inventory-low-stock-video`, `quick-sale-create-video`, `invoice-draft-video`, `quotes-convert-video`, `payments-record-video`, `reports-export-video`, `events-create-video`, `settings-workspace-video`.

All images shown in those sections are actual Practice captures from Work, not simulated interfaces. They are separate from the earlier generated Catalog SVG illustrations and the older narrated area overview videos. Captions are included as local `media/task-*.vtt` tracks; videos use native controls and do not autoplay. Verify asset availability and browser playback independently from GitHub Pages tests.

## November 26, 2026 — Help text and release audit

Source reviewed: live app source from `3DPrintRJ/3d-amazing-sales-manager-web` at production commit `50f3d9c6cc8213540e743e34cc0b1ec8062ccece`, plus merged November 19–26 app pull requests. The related app navigation and help cleanup is a separate proposed PR.

Changes in this Help release:
- Added `beta-testing.html` for the eight-task checklist, Practice-based testing, direct report sending, screenshot and short-video uploads, 3 MB combined limit, large-video links, final evaluation, and manual six-month reward review.
- Updated Help Overview search, Getting Started, Dashboard, Practice, Business Settings, Support, FAQ, Troubleshooting, Admin guidance, relevant related-article links, and November 26/21 What's New entries.
- Explained that the formerly visible desktop `Practice Sandbox` status was passive and redundant with the yellow Practice banner; it has been removed in the accompanying app change.
- Preserved older task videos with an explicit recording-age warning instead of pretending they show the latest top and bottom navigation.
- Updated CI tests to permit accurate references to the real Beta Testing feature; they previously banned the word “beta” across every public article.
- Kept the distinction between app report email acceptance, actual inbox delivery, and Zoho Desk ticket creation. **Only the first stage is recorded by the app; successful Zoho routing remains unverified until a real manual ticket test.**

**Not visually recaptured in this release:** authenticated screenshots, existing narrated November 17 workflow videos, and mobile Safari playback. Do not call older imagery current. Before claiming full screenshot parity, capture fresh controlled Practice images on desktop and iPhone and verify no private Business/customer data.

**Verification:** GitHub CI and Help search/link tests are mandatory. A successful build or GitHub Pages update is not manual browser acceptance. Check actual app Help-button routing from `/beta-testing`, desktop/mobilenav labels, and Help return context after both repositories deploy.


## Public launch documentation baseline — December 4, 2026

Customer-facing release notes begin December 3, 2026. Earlier material remains in Git history, not the public changelog. The in-app What's New drawer consumes the same Help Center changelog. Publish only production-verified customer changes; coordinate with the application release and update the relevant guide, search terms, and media where needed. Starter, Maker and Pro are the only current customer subscription offers; use the current verified regular prices and allowances, not historic plan proposals. Do not include temporary marketing offers in permanent Help, roadmap or release notes. Retired testing instructions and links do not belong in customer Help. Existing verified media remain in place unless review establishes that they are misleading; capture replacements from public screens or controlled Practice sessions, not private accounts. The November 17 inventory and provenance above are historical records, not a current assertion that authenticated captures are missing. Review current sign-in/registration/Contact Support screens and mobile navigation first; replace outdated media only with authentic verified captures. Maintain the existing documentation, app regression inventory, feature-tracking issues and public roadmap rather than creating another system.

## Comprehensive instructional tutorial standard — December 4, 2026

This section supersedes the earlier short-clip duration guidance. Preserve the historical capture and release records above.

- Plan each comprehensive tutorial around a complete practical workflow, generally 2–4 minutes; allow more time when complexity warrants. Retain useful short clips as quick references rather than discarding them solely because of duration.
- Show multiple realistic examples when useful, explain what to do and why, and allow time to understand fields, choices and results. Catalog creation should demonstrate a 3D-printed product, another handmade product and a purchased product for resale; review saved items, costing, selling prices and inventory without implying that saving an item receives stock.
- Use genuine current application footage and synthetic Practice data for signed-in workflows. Public registration/sign-in footage must not disclose credentials, verification links, personal email addresses or account information. Do not create or modify real Business records for recording.
- Prepare scripts, example data and capture sequences before a consolidated Work recording session. Record build SHA, capture date, device/browser, theme, source and task. Preserve original recordings/screenshots in the existing Dropbox media structure and keep edited derivatives separate.
- Include clear English narration, synchronized captions, a representative poster, written instructions and native accessible video controls. Avoid unnecessary loading sequences, repetitive typing, autoplay and misleading cuts. Exclude temporary promotions and retired plan or testing references from customer tutorials.
- Audit existing footage and screenshots against current production before replacing them; preserve accurate material and distinguish metadata/caption checks from visual inspection. Prioritize registration and confirmation, sign-in/recovery, Contact Support, plan management, desktop/mobile navigation, and Catalog creation and costing. Record any visual or device acceptance that remains pending. Verify playback, captions, links, responsive sizing and privacy before publication.


## December 28 instructional media audit — technical playback and caption timing

The 13 published Help articles containing media have 28 instructional image placements (27 unique images) and 20 videos. Current desktop Chromium playback verification: all 28 image placements loaded, all 20 videos loaded with native inline controls and posters, and all 20 caption tracks loaded. Existing clips are brief quick references, not full current workflow tutorials. Audited text/caption timing; the ten task caption tracks included short adjacent cue overlaps (50 ms); corrected only overlapping end times, preserving narration/text and original recordings. Catalog explains the historical Manual label beside the clip (now Enter price).

**Current capture backlog, not visual or iPhone acceptance:** replace the account login/recovery images and add confirmation/resend and Contact Support; recapture Dashboard/Practice/navigation, appearance and exact/contains search; Catalog acquisition/Enter price/Assembly costing and inventory; quote validity/conversion, invoice shipping/postage, Quick Sale and payments; event setup/expenses and updated Event Summary, reporting/export; workspace and payment setup. Use authentic current Practice footage and current public UI. Record full workflows, preserve originals and note exact app build, device, theme, and acceptance. Existing old clips remain available with age limitations. No real customer records, payments or signups are to be created for capture. Actual iPhone Safari capture and signed-in desktop workflow checks require appropriate device/account access and remain open.
