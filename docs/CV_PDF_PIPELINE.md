# CV PDF pipeline

Two CVs ship from the same content. They are different documents, not one document in two colours.

---

## The two variants

### Designed — `/api/cv/designed`

The site's own design language, printed to A4 by headless Chromium — a light, printer-friendly sheet.

- Source: `src/app/render/cv/designed/page.tsx` + `CvDocument.tsx` + `CvPaginator.tsx` + `print.css`
- Renderer: `src/lib/pdf/designed.ts` using `playwright-core` against the system Chromium
  (`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`, default `/usr/bin/chromium-browser`)
- Chromium launch flags include `--no-sandbox` and `--disable-dev-shm-usage`, which are required
  in a container; the renderer only ever loads this project's own markup
- Light, printer-friendly design: white paper, dark ink, pale tinted cards and faint outline-only
  industry glyph shapes borrowed from the site's living background (`CvBackdrop.tsx`,
  `src/lib/background/glyph-shapes.ts`), so the PDF reads cleanly on a black-and-white printer

**Pagination is measured, not guessed.** The route renders every block once, off-screen, at the
real 182 mm body width. `CvPaginator.tsx` measures each block, packs it into an A4 sheet without
splitting it, keeps a section heading with the entry that follows it, adds a "… (continued)" heading
when a section runs overleaf, and distributes each sheet's leftover height into the gaps between
blocks instead of leaving one dead band above the footer. It then sets `data-cv-ready` on `<html>`,
and `renderDesignedCv()` waits for that flag before printing — a pagination failure fails the
render rather than shipping a half-empty PDF. The decorative backdrop template is cloned into
every sheet, so the faint glyphs repeat across pages without touching block measurement.

**Portrait.** `src/lib/pdf/avatar.ts` reads `profile.avatarPath` from the media volume, crops it to a
square with `sharp`, and inlines it as a JPEG data URI. It has to be inlined: nginx serves `/media/*`,
not the Next process Chromium is printing from, so an `<img src="/media/…">` would be missing from
the PDF. No avatar (or the switch off) prints a monogram instead.

### ATS-friendly — `/api/cv/ats`

A deliberately plain document, and the one that matters to an applicant-tracking system.

- Source: `src/lib/pdf/ats.tsx`, built with `@react-pdf/renderer` as **structured data, not HTML**
- The rules it follows, each of which exists to keep a parser happy:
  - strict single column — no columns, no tables, no sidebars
  - **no images by default**; the profile photo is an opt-in switch (see below)
  - built-in **Helvetica** families only (base-14, not embedded)
  - real selectable text, no letter-spacing tricks
  - conventional headings in a fixed order: `Professional Summary`, `Experience`, `Education`,
    `Skills`, `Certifications`, `Projects`
  - dates as `Month YYYY`, positions and companies on their own lines
  - plain hyphen bullets, one fact per line, no page numbers, no running heads
- Refined visual hierarchy that stays ATS-safe: larger name with an accent rule, coloured section
  headings with thin vector rules, a pale "Portfolio & Live Demos" callout with the portfolio,
  GitHub and LinkedIn links plus the live-demo note. All decoration is vector rectangles, never
  images, so the extracted text layer is unchanged; the callout is controlled by `cv.showHighlights`.
- When the photo is enabled it is one `Image` beside the identity block — never inside the text
  flow — so the reading order of the text layer is unchanged.

## Document settings

Three keys in `app_settings`, edited on `/admin/cv`:

| Key | Default | Effect |
|-----|---------|--------|
| `cv.designed.includePhoto` | `true` | Prints the portrait in the designed header band |
| `cv.ats.includePhoto` | `false` | Prints the portrait beside the ATS header |
| `cv.showHighlights` | `true` | Prints the Portfolio & Live Demos highlight block (portfolio/GitHub/LinkedIn links + live-demo note) at the top of both CVs |

They are read by `src/lib/settings.ts` (`getCvSettings()`), and `getCvSourceHash()` hashes them
alongside the content — so flipping a switch changes the fingerprint, and the existing automatic
regeneration re-renders both PDFs. There is no stale window in which the panel and the download
disagree.

## Why the ATS variant is tested rather than trusted

`src/lib/pdf/ats.test.ts` constructs the PDF, extracts **its own text layer** with `pdfjs-dist`, and
asserts:

- every required section heading is present, in the right relative order
- every expected job title and company appears
- dates match the `Month YYYY` format
- the document contains no image XObjects (and exactly one when the photo switch is on)
- the extracted text is substantial (i.e. the text is genuinely text)

There is a second case that renders with the photo enabled and asserts the image is embedded **and**
the text layer still extracts the sections, titles and dates in the same order — a photo must never
scramble the part a parser reads.

Run it with:

```powershell
npx vitest run src/lib/pdf
```

A change that makes the PDF prettier but unparseable fails this test, which is the entire point.

## How "updated" is guaranteed

Every generated file is recorded in the `GeneratedAsset` table alongside a `sourceHash` — a
fingerprint of **all** CV-relevant content (profile, experiences, education, skills,
certifications, projects).

1. An admin saves anything (`touchContent()` in `src/lib/cache.ts`).
2. `after()` schedules `regenerateAllCvAssets()` — after the HTTP response has been sent, so the
   save is never blocked by a multi-second Chromium run.
3. Each variant is re-rendered, and its `sourceHash` and `sha256` are recorded.
4. `ensureCvAsset()` — used by the download routes — compares the stored hash against the current
   content and regenerates on mismatch.

So the file a visitor downloads is current by construction, not by anyone remembering to press a
button. If a background regeneration fails, the failure is stored on the row, the previous file is
left in place, and the next save retries.

`/admin/cv` shows both variants with their timestamp, size, stored hash and whether the cache is
currently stale, plus a **Regenerate now** button that forces it.

`prisma db seed` is the one content path that does not call `touchContent()`. After a re-seed, request
both download routes (`GET /api/cv/designed` and `GET /api/cv/ats`) or press **Regenerate now** so the
cached PDFs and the recorded sizes on `/cv` reflect the new content before the first visitor arrives.

## Endpoints

| Endpoint | Result |
|----------|--------|
| `GET /api/cv/designed` | The designed PDF, `Content-Disposition: attachment` |
| `GET /api/cv/ats` | The ATS PDF, `Content-Disposition: attachment` |
| `GET /api/cv/<kind>?inline=1` | Same file, `Content-Disposition: inline` (used by the Android app for in-app preview) |

Both set a long-lived `Cache-Control` and are served off the media volume by nginx rather than
through the Node process.

## Internal render surfaces

`/render/cv/designed` and `/render/cv/ats` exist only so Chromium can print them. They are gated by
a short-lived HMAC token (`signRenderToken()` / `verifyRenderToken()` in `src/lib/crypto.ts`) and
return 404 without a valid one, and they carry `X-Robots-Tag: noindex` from `next.config.ts`.

## Adding or reordering content

Both variants read `getCvSource()` in `src/lib/queries.ts`. Anything added to that function's return
value is automatically:

- included in the `sourceHash`, so edits invalidate the cached PDFs
- available to both generators

Add a field there and in the two generators; there is no third place to update.

## Curated selected projects

Both variants print only projects flagged `cvSelected` — the designed sheet takes up to 8 of them, and
the ATS resume prints the same set followed by `Full portfolio and case studies: {websiteUrl}`. The
flag lives on `Project` (migration `20261227130000_project_cv_selected`), is seeded from
`SeedProject.cvSelected`, and is editable at `/admin/projects/<id>` → Publishing → *Show on CV / resume*.
`getCvSource()` sorts selected projects first and projects only the CV fields, so demo-credential
edits never change the CV source hash.
