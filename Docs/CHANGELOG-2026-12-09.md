# Changelog — 2026-12-09

Change round 1 on the v2 mockups, approved by the client on 2026-12-09, and the first build of the v2 site in the project root (`dreamland-pictures-v2/`).

Source of the starting design: `Docs/Files/Dreamland Pictures — Website Mock v2-project/` and `Docs/Files/Dreamland Pictures — Website Build Prompts v2 (reference-led).md`.

## Approved changes

### All pages — fonts from DLP v1

Only the fonts are taken from v1 (`dreamland-pictures-v1`). Colours, layouts and content stay v2.

| Role | v2 mock | Now (from v1) |
| --- | --- | --- |
| Headlines / display | Sora 600 | **Fraunces** (v1's own files, `app/fonts/fraunces-display-*.woff2`) |
| Body and UI | Inter | **Inter Tight** (variable) |
| Labels, numbers, timecodes | JetBrains Mono | JetBrains Mono (unchanged, v1 uses it too) |

### Home page

- Theme changed from **dark to light**.
- **Dreamland Blue replaces Dreamland Orange** everywhere (buttons, headline highlights, enquiry panel, process highlight).
- "An archive of ideas, made real." — project cards made shorter so the **whole section fits in one viewport**.
- Testimonials — cards **change automatically** (with a pause control).
- "Accelerate." — the orange box behind the word is **replaced with a hand-drawn scribble**.

### FORM page (Branding)

- **Pink / magenta replaced with green** — the lime green of the REACH circle on the Home page (`#C8F03C`).
- Section two — the section **locks while scrolling and 3 images rise up** one after another; the page continues once all three are in place.
- "A brand is more than what people see…" section — height reduced so it **fits in one viewport**.

### BUILD page

- "We think beyond the interface." — all five cards now use the **default card colour**; a card turns **blue only on hover** (the last card was always blue).
- Closing blue panel — headline set on **two lines**, like the FORM page's closing panel: "Have a business challenge? / Let's build the solution."

### REACH page

- **Not built in this round.** Its changes are still to be confirmed.

### PRODUCTION page

- No design changes. **Noted: the hero will hold videos.** The hero is built to take a muted, looping video with a poster frame as soon as files exist.

### Contact page

- **Same light theme and Dreamland Blue as Home.**
- The "Usually replies within [1 working day]" badge is **removed**.

## Decisions taken while building (please review)

These points were raised on 2026-12-09 and the build went ahead on the proposed defaults. **Points 1–3 were confirmed by the client on 2026-12-09.**

1. **Which blue.** *(Confirmed.)* "Dreamland Blue" is the logo blue **`#8295A8`**. White text on it is hard to read at normal sizes (about 3.1:1), so:
   - large blue areas (enquiry panel, scribble, highlights in shapes) use `#8295A8` with dark text;
   - buttons and blue text on light backgrounds use a deeper shade of the same blue, **`#4A5F74`** (about 6:1 with white).
2. **Which green.** *(Confirmed.)* The attached reference image did not come through; the green used is the REACH circle on Home, **`#C8F03C`**. Lime with white text is unreadable, so lime fills carry dark text, and green text on light backgrounds uses a darker green, **`#4F6B0F`**.
3. **FORM "section two"** *(Confirmed)* is the brand-board section directly under the hero. The three rising images are: Althiya brand board, Asthivaar logo, Deepnap packaging (placeholders until real images exist).
4. **FORM green on other pages.** To keep the FORM division consistent, FORM's pink was also changed to green where FORM appears on other pages (Home hero widget, Home "Four Worlds" FORM tile, Contact "Branding" chip).
5. **FORM and REACH now share lime green.** Both divisions use `#C8F03C`. To decide when the REACH changes are confirmed.
6. **Footer** is shown on every built page (the mockups only had it on Home), as Prompt 0 asks.
7. **Links to pages not built yet** (Work, About, REACH) open a "This page doesn't exist (yet)." page.

## Build status

Built in the project root as a Next.js 15 site (TypeScript, Tailwind v4, plain CSS per page). `npm run build` passes.

| Route | Page | Theme |
| --- | --- | --- |
| `/` | Home | Light, Dreamland Blue |
| `/capabilities/form` | FORM — Branding | Light, green |
| `/capabilities/build` | BUILD — Websites & Software | Dark, electric blue |
| `/capabilities/production` | PRODUCTION — Films | Dark, ember (hero ready for video) |
| `/contact` | Contact | Light, Dreamland Blue |
| `/api/enquiry` | Enquiry form endpoint | — |

Checked in the browser at 1440 × 900 and 375 × 812:

- Fonts load: Fraunces, Inter Tight, JetBrains Mono.
- Home "archive" section and FORM "A brand is more than…" section are each exactly one screen tall at 1440 × 900.
- Testimonials change every 6 seconds; pause on hover, focus, or the Pause button.
- FORM section two locks and the three images rise one after another, then the page continues.
- BUILD process cards are all default colour; blue on hover. Closing panel is on two lines.
- Contact form validates fields, prefills from `?service=` and `?msg=`, and shows the error state with the WhatsApp fallback while email is not configured.
- No horizontal scrolling on mobile; 3 floating cards at most on mobile.

To add the PRODUCTION hero video: put the files in `public/media/production/` and set `HERO_VIDEO` in `app/capabilities/production/page.tsx`.

Run locally:

```powershell
npm install
npm run dev
```

## Not in this round

- REACH page.
- Work, case study and About pages (Prompts 6 and 7).
- Real content: contact details, stats, testimonials, FAQ answers, project images and videos (all still `[placeholder]`).
- Sending enquiries by email needs `RESEND_API_KEY` and `ENQUIRY_EMAIL` to be set; without them the form shows an error with a WhatsApp fallback.
