# Dreamland Pictures — Website Build Prompts v2 (reference-led)

Dec 9, 2026 · @Thoorigai

## Design direction and how to use

The new site takes its look from Outcrowd and Maayasthra: centred heroes, floating UI widget cards, a pill nav, bento grids, a geometric sans, and one bright CTA colour. From the Vercel prototype it takes only the text, page list, project names and the four-square logo. It does not copy its ivory, serif, editorial layout.

**One style, five rooms.** Every page uses the same system: a floating pill nav, a centred hero with a pill badge and floating widget cards, 24px-radius bento tiles, glass cards, the same motion, and the same enquiry form. Each service page changes only its colours, its light or dark mode, and one signature interactive module.

| Page | Mode | Background | Accent 1 | Accent 2 | Signature module |
| --- | --- | --- | --- | --- | --- |
| Home | Dark | Night #08080B | Dreamland Orange #FF5A36 | The four division colours on widget cards | "Four Worlds" bento |
| FORM — Branding | Light | Paper #FAF7F2 | Hot Magenta #FF3EA5 | Sunflower #FFC83D + Violet #7B3CFF | Brand Playground: type your name, see it branded |
| BUILD — Websites & software | Dark | Deep Space #06080C | Electric Blue #3B82FF | Cyan #4FE3F0 | Live Lab: working 3D visualizer, calculator, configurator |
| REACH — Strategy & marketing | Light | Sage Mist #EEF1E6 | Forest #16301F | Signal Lime #C8F03C | Growth dashboard that animates as you scroll |
| PRODUCTION — Films | Dark | Cinema #0A0807 | Ember #FF5A2E | Amber #FFB547 | Viewfinder showreel + aspect-ratio frame switcher |

**Type:** Sora (display, 600) for every headline, Inter (body and UI), JetBrains Mono (labels, numbers, timecodes). The logo keeps its own wordmark.

**Paste order:** Prompt 0 first, then one page prompt per session (1 → 9). In Claude Code or Cursor, run them on the existing Next.js repo. In v0, Lovable or Framer AI, paste Prompt 0 together with each page prompt.

**Fill before launch**

- [ ] Real email, phone, WhatsApp number, studio address, social links
- [ ] Real stats, client logos, 3 testimonials, FAQ answers (all ship as `[placeholder]`)
- [ ] Budget ranges in INR that match your real prices
- [ ] Spellings of "Althiya" and "Suvi Thoorigai" against the client brands

## Reference board

Outcrowd sets the hero and widget language and Maayasthra the service-page structure; five award-level studios add the motion and work-presentation patterns.

| Site | Pattern taken | Where it lands |
| --- | --- | --- |
| [Outcrowd](https://www.outcrowd.io/) | Black canvas, floating pill nav with orange CTA, pill badge, centred sans headline, central device mockup ringed by floating widget cards (charts, "+30%" bubble, coloured tag stickers), stats row, stacked case studies, FAQ, "Book a call" repeated | Global shell, every hero, stats, FAQ |
| [Maayasthra — Brand Identity](https://maayasthra.com/services/brand-identity) | Plain-language service H1 ("Branding, Made Distinct."), sub-service index beside the hero, logo strip, bento image gallery, case block with a meta grid, "Not sure what you need yet?" panel | Service-page skeleton, case meta grid, quick-start cards |
| [basement.studio](https://basement.studio/) | Logo wall, featured projects with tag lists, four capability blocks, ESC-to-close full-screen menu | Mobile menu, project tags |
| [Lusion](https://lusion.co/) | Scroll-to-explore hero, Play Reel with mute, featured work with category tags, playful closing CTA | Showreel player, closing CTAs |
| [Rejouice](https://www.rejouice.com/) | Showreel hero, "At a Glance" stats, looping logos, live office clocks | Stats, footer clock |
| [Locomotive](https://locomotive.ca/en) | Smooth-scroll choreography, featured work + "All Work" | Smooth scroll, reveals |
| [Unseen Studio](https://unseen.co/) | Work filtered by Branding / Digital / Motion, "Say hello" split by enquiry type | Work filters, service chips on the form |

**Avoid:** loaders over 1.2 s, sound on autoplay, scroll-jacking, heavy WebGL on mobile, cookie banners over the CTA.

## Prompt 0 — Master: design system and global shell

Run once; it builds tokens, five themes, the floating-widget motion system, the shell, the enquiry form and a `/styleguide` route.

```text
ROLE
You are a senior creative developer and UI designer building a new website for Dreamland Pictures, "An Integrated Creative Growth Company" (tagline "We Imagine. We Create. We Accelerate."). It sells four services through four divisions: FORM (Branding & Design), BUILD (Digital & Technology), REACH (Strategy & Marketing), PRODUCTION (Films & Visual Storytelling). The single conversion goal on every page: submit the enquiry form or message on WhatsApp.

CONTENT SOURCE — NOT A DESIGN SOURCE
Take ALL text, page names, service lists and project names from the prototype at https://dlp-v2.vercel.app. Do NOT copy its visual design (ivory background, serif editorial layout). The visual language comes from the references below.

VISUAL REFERENCES
- https://www.outcrowd.io — black canvas, floating pill navigation with a bright orange CTA, small pill badge above a centred geometric-sans headline, a central device/dashboard mockup surrounded by floating widget cards (mini charts, a round "+30%" stat bubble, coloured tag stickers) that drift with parallax, stats row, stacked case studies, FAQ.
- https://maayasthra.com/services/brand-identity — plain-language service headline, sub-service index next to the hero, client logo strip, bento image gallery, case block with meta grid (Genre / Industry / Category), "Not sure what you need yet?" panel, orange accents.
Overall feel: clean, minimal, animated, futuristic, premium.

STACK
Next.js 15 App Router + TypeScript; Tailwind CSS v4 with CSS variables; GSAP 3 (ScrollTrigger, SplitText) + Lenis smooth scroll; next/font: Sora (500, 600, 700) display, Inter (400, 500, 600) body/UI, JetBrains Mono (400, 500) labels; react-hook-form + zod; Resend for email; next/image; lazy <video muted loop playsInline>.

LOGO
Keep the existing logo: a 2x2 square mark (plum #56334D, blue #8295A8, sage #B4B995, terracotta #BC684E) + wordmark "Dreamland Pictures". On dark pages the wordmark is white.

THEMES — data-theme on <body>: home | form | build | reach | production
Semantic tokens every theme defines: --bg, --bg-2, --card, --card-border, --ink, --ink-2 (muted), --accent, --accent-2, --accent-3, --on-accent, --glow.
home (dark):       bg #08080B, bg-2 #111116, card rgba(255,255,255,.04), card-border rgba(255,255,255,.08), ink #F5F5F7, ink-2 #9A9AA6, accent #FF5A36 (Dreamland Orange), accent-2 #3B82FF, accent-3 #C8F03C, on-accent #FFFFFF, glow rgba(255,90,54,.18)
form (light):      bg #FAF7F2, bg-2 #FFFFFF, card #FFFFFF, card-border rgba(17,17,17,.08), ink #141414, ink-2 #5C5C66, accent #FF3EA5 (magenta), accent-2 #FFC83D (sunflower), accent-3 #7B3CFF (violet), on-accent #FFFFFF
build (dark):      bg #06080C, bg-2 #0C1118, card rgba(120,170,255,.05), card-border rgba(120,170,255,.14), ink #EEF3FF, ink-2 #8B97AD, accent #3B82FF (electric blue), accent-2 #4FE3F0 (cyan), accent-3 #7CF5B0 (live green), on-accent #FFFFFF, glow rgba(59,130,255,.22)
reach (light):     bg #EEF1E6, bg-2 #F7F8F2, card #FFFFFF, card-border rgba(22,48,31,.10), ink #16301F (forest), ink-2 #55665A, accent #16301F, accent-2 #C8F03C (signal lime), accent-3 #FF5A36, on-accent #C8F03C
production (dark): bg #0A0807, bg-2 #14100D, card rgba(255,240,225,.04), card-border rgba(255,240,225,.10), ink #F6EFE6, ink-2 #A69B8F, accent #FF5A2E (ember), accent-2 #FFB547 (amber), accent-3 #FF3B30 (REC red, tiny use only), on-accent #FFFFFF, glow rgba(255,90,46,.20)
Components use ONLY semantic tokens so the same library works in every theme. Text contrast at least 4.5:1 in every theme.

TYPOGRAPHY
- Display: Sora 600, letter-spacing -0.03em, line-height 1.02. Hero clamp(44px, 6.5vw, 104px); H2 clamp(34px, 4.2vw, 64px); H3 clamp(22px, 2vw, 30px).
- One word or phrase per headline may be highlighted: in --accent colour, or inside a rounded "marker pill" (inline-block, padding 0 .25em, radius .25em, background --accent, color --on-accent).
- Body: Inter 17px / 1.6, max 60ch, --ink-2 for secondary text. Badges and labels: Inter 500 13px, or JetBrains Mono 12px uppercase tracking .08em for technical labels.

LAYOUT
- 12-col grid, max-width 1320px, gutter 24px, section padding clamp(88px, 10vw, 150px).
- Radius: 999px pills; 24px cards and bento tiles; 32px large media frames; 14px inputs.
- Glass card: background --card, 1px --card-border, backdrop-filter blur(16px), inner top highlight inset 0 1px 0 rgba(255,255,255,.06), shadow 0 20px 60px -20px rgba(0,0,0,.45) on dark themes, 0 20px 50px -24px rgba(20,20,20,.18) on light.
- Bento: CSS grid 12 cols, row unit 110px, gap 16px; tiles span 3/4/5/6/7/8/12 × 2/3/4/5 rows; mobile = 1 column.
- Dark themes get a subtle background: radial --glow behind the hero (900px) + a 1px grid pattern at 4% opacity masked to fade at the edges.

THE FLOATING-WIDGET SYSTEM (signature of the whole site)
Build <FloatingStage> + <Widget> components for heroes:
- Stage: a central media frame (device/browser/screen mockup, radius 32px) with 5–8 widgets absolutely positioned around it, overlapping its edges.
- Widget types: StatBubble (round 120px, accent fill, "+30%" style big number + 2-word caption), MiniChart (glass card with a 6-bar or line chart that animates in), TagSticker (rotated -6° to 8° pill in accent-2/accent-3 with short text), IconTile (56px rounded square with an icon), MiniCard (avatar/thumbnail + 2 lines), ProgressCard (label + animated progress bar).
- Motion: on load widgets pop in with stagger 0.06s (scale .8→1, y 20→0, back.out ease). Each widget has a depth value (0.2–1); on scroll they move at speed × depth (parallax), on mouse move they shift up to 14px × depth. Idle: gentle float (y ±6px, 4–7s, sine, random phase).
- Mobile: show only 3 widgets, no mouse parallax.

MOTION SYSTEM
Easing cubic-bezier(.22,1,.36,1). Headlines: SplitText by words, y 100%→0 with mask, stagger .04, .8s. Blocks: fade + y 30px on enter (start "top 85%"), once. Media: clip-path inset(8% round 32px) → inset(0 round 32px) + scale 1.1→1, scrubbed. Counters count up on enter. Marquees CSS-only, pause on hover. Route change: a full-screen panel in the destination theme's --accent slides up, shows the division name, slides away (.6s). Cursor (pointer: fine): 10px dot, grows to an 80px circle labelled View / Play / Drag over media. Buttons magnetic (max 8px). Card hover: lift -4px + border brightens + glow follows the cursor inside the card (radial gradient at pointer position). prefers-reduced-motion: disable Lenis, parallax, float, scrub, cursor and page transition; keep 0.2s fades.

GLOBAL SHELL
1. NAV — floating pill, centred, top 16px, height 56px, max-width 760px, glass card, radius 999px: logo mark (icon only) · Work · Services (mega menu) · About · Contact · [Start a project] pill in --accent. Shrinks to 48px after scroll. Mega menu: 4 bento tiles, one per division, each in its own theme colours with name, promise ("Shape the Idea." / "Make it Real." / "Take it Further." / "Bring it to Life."), 3 sub-services and a small looping preview. Mobile: logo + "Menu" pill → full-screen overlay with large links, division colour dots, WhatsApp + email; closes on ESC.
2. ENQUIRY DOCK — after 25% scroll, bottom-right: round WhatsApp button (wa.me/[NUMBER]?text=Hi Dreamland, I'm interested in [page service]) + pill "Start a project". Hidden on /contact and while the EnquiryBlock is visible.
3. ENQUIRY BLOCK <EnquiryBlock service="form|build|reach|production|general" title="…" /> at the end of every page: a large rounded panel (radius 40px) in the theme accent gradient. Left: headline, one support line, WhatsApp / Call / Email buttons, small "Reply within [1 working day]" note. Right: the compact enquiry form card (fields in Prompt 8) with the service chip preselected.
4. FOOTER — dark on every page: giant "Let's make something." line with an arrow linking to /contact; columns Studio (Work, About, Contact), Services (four), Connect (Instagram, LinkedIn, Behance, YouTube, WhatsApp — placeholders); email, phone, address placeholders; live clock "[City] · IST hh:mm"; © 2026 Dreamland Pictures.

COMPONENT LIBRARY
Button (primary pill accent, secondary glass pill, text link with arrow) · PillBadge (dot + text) · SectionHead (badge + H2 + intro, centred or left) · FloatingStage + Widgets · BentoGrid + BentoTile · Media (placeholder) · ProjectCard (media, tags as pills, title, arrow; hover lift + cursor View) · ServiceCard (icon tile, number, name, line, deliverable pills) · StatRow (4 counters with hairline dividers) · LogoMarquee · TestimonialCard (quote, 5 stars, avatar, name, role) · ProcessTimeline · FAQ accordion · FilterPills (FLIP) · QuickStartCards · EnquiryBlock · EnquiryForm.

MEDIA PLACEHOLDERS
<Media kind="image|video" ratio="16/9|4/5|1/1|9/16|21/9|2.39/1" label="Althiya — brand board" src? />. Without src: --bg-2 fill, soft diagonal gradient using the theme accents at 10% opacity, label bottom-left in mono, ratio top-right, play glyph for video. With src: next/image or muted looping video with poster. Files: /public/media/<page>/<slot>.

A11Y / SEO / PERFORMANCE
Skip link, visible focus ring (2px --accent, 3px offset), keyboard menus/tabs/accordions, aria-live form errors, alt text from Media labels. Per-route metadata, OG image per theme, JSON-LD Organization + 4 Services. LCP < 2.5s on 4G, CLS < .05.

DELIVER NOW
Project setup, tokens, 5 themes, fonts, providers, nav + mega menu + mobile menu, dock, EnquiryBlock, footer, all components, and /styleguide showing every component in all 5 themes. No page content yet.
```

## Prompt 1 — Home

A dark, Outcrowd-style lobby: centred headline, a showreel screen ringed by widgets in the four division colours, proof, then four doors into the service pages.

```text
Build the HOME page (route /, data-theme="home") with the design system already in this project. Text comes from https://dlp-v2.vercel.app; layout and style from the references in Prompt 0.

1. HERO (min-height 100svh, centred, Outcrowd-style)
- PillBadge: "● An Integrated Creative Growth Company".
- H1 centred, 3 lines: "We Imagine. We Create. *We Accelerate.*" — "Accelerate." in a Dreamland-Orange marker pill.
- Sub (centred, 560px): "We turn ideas into identities, experiences, systems and stories that move businesses forward."
- Buttons: [Start a project →] orange + [Explore our work] glass.
- FloatingStage below the buttons: a 16:9 "screen" (960px wide, radius 32px, glass bezel) playing the showreel placeholder (muted loop, label "Showreel 2026"; cursor "Play" → full-screen player with sound toggle). Widgets around it, one per division colour:
  • top-left IconTile + MiniCard in magenta: "FORM · New brand identity" with a tiny 4-swatch palette
  • left MiniChart in electric blue: "BUILD · Store sessions" 6 rising bars
  • right StatBubble in lime: "+[00]% reach" (placeholder)
  • right-low TagSticker in ember: "● REC  Brand film"
  • bottom-left TagSticker violet "Packaging", bottom-right TagSticker cyan "3D Visualizer"
  • top-right ProgressCard "Project launch 86%"
- Under the stage: LogoMarquee "Brands we've built with" — Althiya, Asthivaar, Deepnap, Gold Potatosart, Kovai Bio Organics, Suvi Thoorigai, Amaravathy Coir, Arulmigu Mariamman Sweets as text-logos (replace with real logos).

2. STATEMENT + STATS
- Centred H2: "Ideas are everywhere. *We make them matter.*" with prototype body (imagination + execution across branding, digital, business technology, marketing and visual production).
- StatRow: [00+] Brands shaped · [00+] Websites & platforms · [00+] Films produced · 4 Creative divisions.

3. FOUR WORLDS (bento, the signature module)
- SectionHead: badge "Our Four Worlds", H2 "One studio. *Four ways to grow.*"
- Bento 12 cols: FORM 7x4 (magenta/sunflower on paper — previews its light theme), BUILD 5x4 (dark + electric blue dashboard), REACH 5x4 (sage + lime growth chart), PRODUCTION 7x4 (cinema black, ember viewfinder).
- Each tile: number, name, promise, prototype description, 4 sub-service pills, a mini visual in its own theme, and "Explore →". Hover: tile lifts, its visual animates (palette swatches shuffle / bars grow / lime line draws / timecode runs). Click → division page through the coloured page transition.

4. SELECTED WORK
- SectionHead: "Selected work" + H2 "An archive of ideas, *made real.*"; FilterPills: All · Branding · Digital · Marketing · Films.
- Bento: Althiya 7x5 · Suvi Thoorigai 5x5 · Deepnap Mattress 4x4 · 3D Product Visualizer 4x4 · Amaravathy Coir 4x4 (video) · Arulmigu Mariamman Sweets 12x4 (wide film). ProjectCards with tag pills and the prototype category line. Button "View all work →".

5. HOW WE WORK
- H2 "A creative journey *from idea to impact.*" Four glass cards in a row connected by an animated dashed line: 01 Think — discover the right idea · 02 Create — design with purpose · 03 Produce — bring it to life · 04 Grow — take it further. A glowing dot travels the line with scroll.

6. TESTIMONIALS — "What clients say": 3 TestimonialCards in a draggable row ([placeholders]), plus a rating badge card "[5.0] average rating" (placeholder).

7. FAQ (centred, 6, answers [team]): branding + website + film together? Typical timeline? Startups and small businesses? How pricing works? Clients outside our city? What you need from us to start?

8. <EnquiryBlock service="general" title="Have something *in mind?*" /> — support: "New business, fresh idea or a challenge to solve — tell us about it."

MOBILE: hero stage shows the screen + 3 widgets; Four Worlds becomes stacked cards; work bento 1 column.
```

## Prompt 2 — FORM: Branding & Design

The one bright, loud page: paper-white with magenta, sunflower and violet, Maayasthra's service structure, and a Brand Playground that carries the visitor's brand name into the enquiry.

```text
Build the FORM page (route /capabilities/form, data-theme="form", LIGHT) with the existing design system. Text from https://dlp-v2.vercel.app/capabilities/form.

1. HERO (Maayasthra structure + Outcrowd widgets)
- PillBadge "● 01 · FORM — Branding & Design".
- H1 left-aligned (7 cols): "Every brand has a story. We give it a *form.*" — "form." in a magenta marker pill, tilted -3°.
- Sub: "We build brand identities that go beyond appearances. Through strategy, visual thinking and purposeful design, we create identities that communicate what a brand stands for."
- Buttons [Build your brand →] magenta + [See branding work] outline.
- Right column (Maayasthra-style index): list of sub-services with hairlines — Brand Strategy · Brand Identity · Packaging Design · UI/UX Design · Graphic & Communication · Creative Direction; each anchors to its card.
- FloatingStage beneath, full width: a brand-board mockup (logo, palette, type specimen) as the centre frame; widgets: StatBubble sunflower "Logo v3 ✓", TagSticker magenta "Bold", TagSticker violet "Memorable", a palette card with 5 swatches that shuffle every 3s, a type card "Aa — Sora 600", a sticky note "Client approved!" (placeholder), plus three playful shapes (sunflower circle, violet squiggle, magenta star) floating with parallax.
- Logo strip under: FORM clients (Althiya, Asthivaar, Deepnap, Gold Potatosart, Kovai Bio Organics).

2. BRAND PLAYGROUND (signature module)
- SectionHead badge "Try it" · H2 "See your name *as a brand.*"
- Big input "Type your brand name" (default "Dreamland", max 24 chars).
- Bento of 4 tiles updating live: Wordmark (8x3, huge Sora 700), Monogram (4x3, first letter in a rotating badge), Business card (6x3, mock card with name + "Founder"), Social post (6x3, square post with the name on a colour block).
- Palette pills: Magenta Pop · Sunflower · Violet Night · Mono · Earth; clicking recolours all tiles (0.5s tween).
- Button "Love it? Let's make it real →" opens /contact?service=form&msg=Brand name: [typed name].

3. INTRO
- Big centred quote: "A brand is more than what people see. *It's what they remember.*" + prototype paragraph ("From the first idea to the smallest visual detail…").

4. SERVICES (bento of ServiceCards, copy from prototype)
01 Brand Strategy 6x3 · 02 Brand Identity 6x3 (logo-exploration grid that shuffles on hover) · 03 Packaging Design 4x3 (box net that folds into a 3D box on hover, CSS 3D) · 04 UI/UX Design 4x3 · 05 Graphic & Communication Design 4x3 · 06 Creative Direction 12x2. Each card: colourful icon tile, number, name, one line, deliverable pills [team to confirm], e.g. Logo system · Typography · Colour palette · Brand guidelines. Tiles alternate background tints: magenta 8%, sunflower 15%, violet 8%.

5. WORK GALLERY (Maayasthra bento gallery)
- H2 "Brands we've shaped." Masonry bento of 8 Media placeholders mixing 4:5 and 16:9 (labels: Althiya brand board, Asthivaar logo, Deepnap packaging, Gold Potatosart identity, Kovai Bio Organics packaging, applications…).
- Then one featured case block (Maayasthra style): wide hero Media, title + one line, meta grid Category · Industry · Deliverables · Year [placeholders], and 4 smaller Media below. Rotate between projects with prev/next pills.

6. PROCESS — 5 numbered glass cards on a dotted path: Discover · Position · Design · Refine · Deliver ([team to edit]).

7. NOT SURE WHAT YOU NEED? — three QuickStartCards: "Starting a new brand" · "Refreshing my brand" · "Packaging for a product"; each opens the form with service=form and a preset message.

8. FAQ (4, answers [team]): timeline for an identity? What we receive? How many logo options? Do you handle printing?

9. <EnquiryBlock service="form" title="Your brand has a story *waiting to take shape.*" /> — magenta→violet gradient panel.
```

## Prompt 3 — BUILD: Websites & software

The page closest to your Outcrowd screenshots: deep-space dark, electric blue and cyan, a central dashboard ringed by widgets, and a Lab of working demos.

```text
Build the BUILD page (route /capabilities/build, data-theme="build", DARK) with the existing design system. Text from https://dlp-v2.vercel.app/capabilities/build.

1. HERO (centred, Outcrowd-style)
- PillBadge "● 02 · BUILD — Digital & Technology".
- H1 centred: "Beyond websites. We build digital experiences that *move business forward.*" — the italic phrase in electric blue with a soft glow.
- Sub: "We design and develop digital platforms, intelligent systems and interactive tools that connect businesses with possibilities."
- Buttons [Start a digital project →] blue + [Explore the Lab] glass.
- FloatingStage: centre = a large tablet/browser mockup showing a dark e-commerce dashboard placeholder (radius 32px, slight perspective tilt rotateX(8deg) that flattens on scroll). Widgets: MiniChart "Orders this week" with a cyan line rising; StatBubble blue "+[00]% conversions"; ProgressCard "Deploying… 92%" with a live green dot; MiniCard "New vendor added · Suvi Thoorigai"; TagSticker cyan "3D Visualizer"; TagSticker green "● Live"; IconTile code brackets; a tiny terminal card typing "npm run build ✓".
- Background: blue radial glow + 1px grid fading out; a mono coordinate readout "X 0000 / Y 0000" tracking the cursor in the corner.

2. TRANSFORMATIONS — three glass rows that animate left→right on scroll: "A website → a sales channel" · "A platform → a network of businesses" · "An interactive tool → a customer". Then the prototype paragraph "Technology should do more than exist. It should make things possible."

3. WHAT WE BUILD — three big tabs (pill segmented control): A Digital Experiences · B Intelligent Business Systems · C Interactive Sales Experiences. Each tab shows a bento: left text (tagline + bullet list from prototype), right a Media mock in a glass frame. A: Corporate websites, E-commerce websites, Interactive websites, Product showcase platforms, Multi-vendor marketplaces, Custom web applications. B: Custom software, ERP, Business management systems, Workflow automation, AI integrations, Operations & inventory systems, Custom dashboards (+ "Case studies coming soon" badge). C: 3D visualizers, cost calculators, product configurators.

4. THE LAB (signature module, bento of working demos labelled "Concept demo")
- 3D Product Visualizer 8x4: room image with a masked floor; swatch buttons Dusty blue / Sand / Sage recolour the floor (0.4s).
- Cost Calculator 4x4: sliders Floor area (20–500 m²) and Finish level (1–3); result counts up in "demo units", note "Illustrative only".
- Product Configurator 4x3: Base Round/Square, Shade Blue/Ivory toggles morph an SVG lamp.
- Suvi Thoorigai 8x3: browser frame auto-cycling 6 screen placeholders + feature pills (Homepage · Categories · Discovery · Vendor ecosystem).
- Multi-Vendor Marketplace 4x3: animated nodes, vendors → platform → customers.
Each tile: "View case →" + "Want one? →" (form with service=build and the demo name).

5. PROCESS — horizontal pipeline of 5 glass nodes joined by a line with a travelling blue pulse: Understand · Architect · Design · Develop · Evolve (prototype). Close with "We don't just build websites. *We build tools that help businesses sell.*"

6. TECH STACK — two opposite-direction marquees of tech pill chips [team to edit]: Next.js · React · Node.js · Shopify · WordPress · Flutter · Python · PostgreSQL · Three.js · AWS · Figma.

7. FAQ (4): build time, editing content ourselves, hosting & maintenance, connecting to existing software.

8. <EnquiryBlock service="build" title="Have a business challenge? *Let's build the solution.*" /> — blue→cyan gradient panel, glass form card.
```

## Prompt 4 — REACH: Strategy & marketing

A light growth page: sage mist with forest-green ink and signal lime, built around a marketing dashboard that comes alive as you scroll.

```text
Build the REACH page (route /capabilities/reach, data-theme="reach", LIGHT) with the existing design system. Text from https://dlp-v2.vercel.app/capabilities/reach.

1. HERO (split: text left, stage right)
- PillBadge "● 03 · REACH — Strategy & Marketing".
- H1: "Good ideas deserve to *travel further.*" — "travel further." in a lime marker pill on forest ink.
- Sub: "We bring strategy, creativity and communication together to help businesses build meaningful connections and expand their digital presence."
- Buttons [Discuss your growth →] forest + [See what we do] outline.
- FloatingStage right: centre = a phone mockup showing an Instagram-style profile/feed placeholder. Widgets: StatBubble lime "+[00]% reach"; MiniChart "Followers" (line climbing); MiniCard "Google Business Profile · ★ 4.9" (placeholder); TagSticker orange "Campaign live"; ProgressCard "SEO score 92"; a notification card "New enquiry from Meta ad"; concentric lime rings pulsing behind the phone (the prototype's "expanding signal").

2. EDITORIAL NOTE — big centred quote "Being present is one thing. *Being remembered is another.*" + the prototype paragraph about purpose before volume.

3. SERVICES — 8 ServiceCards in a 4x2 grid (desktop), each with a lime icon tile, number, name, italic one-liner and description (prototype): 01 Brand & Business Strategy — Direction before execution. · 02 Social Media Management — Build conversations, not just a presence. · 03 Content Strategy — Every piece of content needs a reason. · 04 Performance Marketing — Put creativity in motion. · 05 SEO — Make discovery easier. · 06 Google Business Profile — Be found where decisions begin. · 07 Campaign Development — Ideas designed to create attention. · 08 Market Research — Understand before you communicate. Hover: card turns forest with lime text and shows "Ask about this →" (form with service=reach + service name).

4. GROWTH DASHBOARD (signature module, pinned scroll)
- A large white dashboard card (radius 32px) with: a line chart, 3 KPI tiles (Reach, Engagement, Enquiries), a channel list (Instagram, Google, Meta Ads, LinkedIn, YouTube). As the user scrolls through 5 steps — 01 Research · 02 Strategy · 03 Creative Direction · 04 Execution · 05 Evaluation (prototype) — the chart draws further, KPIs count up and the active step's card on the left highlights in lime. Label the dashboard "Illustrative data".

5. FOLIOS — a 2x2 bento of the prototype's four plates: I "The Thinking Behind the Brand" · II "Conversations That Matter" · III "Beyond the Scroll" · IV "Designed for Discovery" — each a Media placeholder with a caption and its short paragraph.

6. CHANNEL MARQUEE — Instagram · Facebook · LinkedIn · YouTube · Google Search · Google Ads · Google Business Profile · Meta Ads (text pills).

7. CASE STUDIES — honest card: "Strategy & marketing stories — coming soon" + "Explore our work →". Optional QuickStartCard [only if offered]: "Free brand & digital presence review".

8. FAQ (4): when results show, ad budget, content creation, monthly reporting.

9. <EnquiryBlock service="reach" title="Let's make your brand *part of the conversation.*" /> — forest panel with lime highlights.
```

## Prompt 5 — PRODUCTION: Films & visual storytelling

The cinema room: black, ember and amber, a viewfinder showreel hero, and a frame that changes aspect ratio for each film category.

```text
Build the PRODUCTION page (route /capabilities/production, data-theme="production", DARK) with the existing design system. Text from https://dlp-v2.vercel.app/capabilities/production.

1. HERO (centred over full-bleed video)
- Full-bleed muted looping showreel placeholder, darkened by a bottom-to-top gradient. Viewfinder overlay: corner brackets, top-left mono "REEL 04 · SC.01 / TK.01 · 24 FPS · 2.39:1", top-right running timecode + blinking red REC dot.
- PillBadge "● 04 · PRODUCTION — Films & Visual Storytelling".
- H1 centred: "Some stories deserve more than words. *They deserve a frame.*" — the second sentence in ember.
- Sub: "We transform ideas, products, people and processes into compelling visual stories through filmmaking, photography and creative production."
- Buttons [▶ Play showreel] glass (full-screen player, sound toggle) + [Book a shoot →] ember.
- Floating widgets at the edges: a clapperboard card "Scene 01 · Take 03"; a MiniCard "Factory film · Amaravathy Coir"; TagSticker amber "4K · 24fps"; StatBubble ember "[00]+ films"; a small audio-waveform card animating.
- On scroll: black letterbox bars close in from top and bottom (scrubbed) like a cut.

2. INTRO — "Every frame has a purpose. *Every story has a perspective.*" + prototype paragraph; a sprocket filmstrip of 8 Media frames scrolls sideways with page scroll.

3. WHAT WE FILM (signature module)
- Four pill tabs styled as slates: A Brand Films · B Corporate Films · C Factory & Process Films · D Commercial & Product Films.
- One large Media frame whose aspect ratio morphs per tab (A 2.39:1 → B 16:9 → C 4:5 → D 1:1, 0.8s) with the content cross-fading. Beside it the prototype headline, paragraph and sub-list (A.01–A.04 etc., D has D.05 Social media video content). Button "Plan a [category] →" (form with service=production + category).

4. SELECTED PRODUCTIONS — two large film cards: Amaravathy Coir (Industrial & Brand Storytelling) and Arulmigu Mariamman Sweets (Brand Film & Visual Storytelling), prototype one-liners, runtime [00:00], "Film coming soon" badge until video exists, and a 4-frame contact sheet (Brand film · Factory tour · Manufacturing process · Behind the scenes); moving the cursor over the poster scrubs through the frames.

5. HOW A SHOOT RUNS — an edit-timeline graphic: tracks V1/A1 with 4 clips Pre-production · Shoot · Post-production · Delivery; an ember playhead moves with scroll and the clip under it expands with its details [team to edit].

6. FORMATS WE DELIVER — bento of frames in true ratios: 16:9 Website & YouTube · 9:16 Reels & Shorts · 1:1 / 4:5 Feed · Stills & product photography.

7. FAQ (4): shoot length, travel to location/factory, music licensing, revisions.

8. <EnquiryBlock service="production" title="Have a story worth telling? *Let's put it on screen.*" /> — ember→amber gradient panel; while sending, a REC dot pulses on the button.
```

## Prompt 6 — Work and case-study template

One filterable, dark work index plus a single case-study template that takes on each project's division colours.

```text
Build WORK (route /collection, data-theme="home") and the CASE STUDY template (route /collection/[slug]) with the existing design system.

DATA — /content/projects.ts (typed): slug, title, division (form|build|reach|production), category, summary, tags[], client?, industry?, year?, cover: Media, chapters: Chapter[], status (published|in-progress). Seed the 12 prototype projects with their category + summary lines:
FORM: Althiya, Asthivaar, Gold Potatosart (Brand Identity); Deepnap Mattress, Kovai Bio Organics (Branding & Packaging)
BUILD: Suvi Thoorigai (E-commerce & Digital Platform), Multi-Vendor Marketplace (Platform Development), 3D Product Visualizer (Tile & Interior Experience), Construction Cost Calculator (Interactive Estimation Tool), Product Configurators (Interactive Customisation)
PRODUCTION: Amaravathy Coir (Industrial & Brand Storytelling), Arulmigu Mariamman Sweets (Brand Film & Visual Storytelling)

WORK PAGE
1. Centred hero: badge "Our work", H1 "An archive of ideas, *made real.*", live count "12 projects".
2. Sticky FilterPills (glass bar): All · Branding · Digital · Marketing · Films, each with a division colour dot + count; URL sync ?division=build. Grid / List toggle.
3. Grid: bento rhythm repeating 7/5, 5/7, 4/4/4 columns; ProjectCards with tag pills; FLIP animation on filter.
4. List: rows with number, title (H3), category, division pill, arrow; a 4:5 cover preview follows the cursor while hovering a row.
5. Two honest "In the making" cards (dashed border): Intelligent business systems · Strategy & marketing stories.
6. <EnquiryBlock service=[active filter or general] title="Like what you see? *Let's make yours next.*" />

CASE STUDY TEMPLATE (data-theme = project division)
1. Hero: division PillBadge, H1 title, summary, Maayasthra meta grid (Client · Services · Industry · Year) in glass cells, full-width cover Media (radius 32px) with clip-path reveal.
2. Chapters with a sticky left chapter nav and progress line. Chapter kinds: text+media · bento gallery · palette & type specimen (click swatch to copy hex) · before/after slider · video · device screens carousel · quote · results counters. Defaults — FORM: Insight · Logo exploration · Identity system · Applications · Final expression; BUILD: Challenge · Solution · Features · Screens · Results; PRODUCTION: Story · Shoot · Film · Stills; REACH: Situation · Strategy · Creative · Results.
3. Chapters with status in-progress show a dashed frame and a "Story in progress" pill — never fake content.
4. Mid-page slim CTA: "Want something like [Project]? →".
5. Related (3 cards, same division) + full-width "Next project →" with cover reveal on hover.
6. <EnquiryBlock service=[division] title="Have a project *like this in mind?*" />
```

## Prompt 7 — About

About tells the four-divisions story with the logo's four squares and puts the team front and centre.

```text
Build the ABOUT page (route /about, data-theme="home", DARK) with the existing design system. Text from https://dlp-v2.vercel.app/about.

1. HERO (centred): PillBadge "About Dreamland"; H1 "We are Dreamland Pictures. *A world built around ideas.*"; sub "An integrated creative growth company bringing together design, technology, strategy and visual storytelling." FloatingStage: centre = studio photo placeholder (16:9, radius 32px); four floating cards, one per division colour: "FORM — A brand needs an identity." · "BUILD — An idea needs a platform." · "REACH — A business needs direction." · "PRODUCTION — A story needs a voice."

2. FOUR SQUARES SCENE (pinned): the logo's four squares start together, separate on scroll, each grows into a card in its division theme with its promise and "Explore →", then they lock back into the 2x2 mark beside the line "At Dreamland Pictures, we bring these possibilities together through four creative divisions." + "Our approach is rooted in curiosity, collaboration and the belief that good ideas deserve thoughtful execution."

3. BELIEFS — 2x2 bento of glass cards: 01 Creativity needs purpose. · 02 Technology needs direction. · 03 Growth needs consistency. · 04 Stories deserve perspective. Each with its prototype line and a colour dot.

4. TEAM — line "We are a team of creative thinkers, designers, developers, strategists and storytellers…"; grid of 6 [placeholder] cards: 4:5 portrait, name, role, division pill; hover swaps to a candid photo and shows a one-line fun fact [placeholder].

5. STUDIO BENTO — 5 Media placeholders (workspace, shoot day, whiteboard, team, detail) + StatRow [placeholders].

6. <EnquiryBlock service="general" title="We are always looking for *the next interesting idea.*" />
```

## Prompt 8 — Contact and the enquiry form

Five required fields plus optional one-tap budget and timeline chips, with WhatsApp and call always beside the form.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| Name | text | Yes | 2–80 characters |
| Email | email | Yes | Validated on blur |
| Phone / WhatsApp | tel | Yes | +91 default, "I'm on WhatsApp" toggle on |
| Service | chips, multi-select | Yes | Branding · Websites & Software · Marketing · Films · Something else; prefilled from the page |
| Project details | textarea | Yes | Placeholder changes with the service |
| Budget (INR) | chips | No | Under ₹50K · ₹50K–1.5L · ₹1.5L–5L · ₹5L–15L · ₹15L+ · Not sure yet |
| Timeline | chips | No | ASAP · 1–3 months · 3–6 months · Just exploring |

```text
Build the CONTACT page (route /contact, data-theme="home", DARK) and the shared EnquiryForm used by every EnquiryBlock, with the existing design system.

PAGE
- Centred hero: PillBadge "● Usually replies within [1 working day]"; H1 "Every great project begins *with a conversation.*"; sub (prototype): "Have an idea, a business challenge or a story you want to bring to life? We would love to hear about it."
- Two columns below: LEFT (5 cols) stacked glass cards — WhatsApp (big green-tinted button, wa.me/[NUMBER]), Call ([PHONE]), Email ([EMAIL]), Studio ([ADDRESS] + map placeholder), Hours ([Mon–Sat 10:00–19:00 IST]). RIGHT (7 cols) the form card (radius 32px, glass, padding 40px), heading "Tell us about your project" with a 3-dot step hint.
- Below: "What happens next" — 3 glass cards: 01 We reply within [1 working day] · 02 A [30-minute] discovery call · 03 A proposal with scope, timeline and cost. Then 3 FAQs.

FORM (react-hook-form + zod)
Name* · Email* · Phone/WhatsApp* (country select +91 default; toggle "I'm on WhatsApp") · Service* multi-select chips with division colour dots: Branding (FORM) · Websites & Software (BUILD) · Marketing (REACH) · Films (PRODUCTION) · Something else · Project details* (textarea 10–2000 chars, auto-grow; placeholder by first service — Branding: "Tell us about your business and what your brand needs…" / Websites: "What should the website, platform or tool do for your business?…" / Marketing: "Where is your brand today and where do you want it to grow?…" / Films: "What story do you want to tell, and where will it be used?…") · Budget chips (optional) · Timeline chips (optional).
Hidden: source page, service prop, UTM params, honeypot.

BEHAVIOUR
- Prefill from ?service= and ?msg= (used by Brand Playground, Lab tiles, film tabs, quick-start cards).
- Inputs: 14px radius, glass fill, floating labels, accent focus ring; selected chips fill with --accent.
- Validate on blur; friendly errors ("Please add an email so we can reply"), aria-live; never clear typed values.
- Submit [Send enquiry →]: magnetic, full width on mobile; sending state with a progress bar along the button.
- Success in place: the four logo squares assemble into a check; "Thank you, [first name]. We'll reply within [1 working day]." + summary of their choices + [Chat on WhatsApp now] + [See our work].
- Error: keep values; "Something went wrong on our side — try again or message us on WhatsApp."
- Server action: zod validation, honeypot + 5/hour/IP limit, Resend email to [ENQUIRY_EMAIL] (subject "New enquiry — [services] — [name]") + branded auto-reply; optional POST to a Google Sheets webhook. Analytics: generate_lead (service, budget, timeline, source_page), whatsapp_click, call_click.
- Compact variant (inside EnquiryBlock): same fields, budget + timeline under "+ Add budget & timeline".
```

## Prompt 9 — QA pass

Run last, in the same project, so the builder audits and fixes its own work.

```text
Audit the whole Dreamland Pictures site and fix every failure. Report each check, its result before, and the fix.

- Responsive at 360, 390, 768, 1024, 1280, 1440, 1920px: no horizontal scroll, no overlapping widgets over text, tap targets ≥ 44px. FloatingStage shows max 3 widgets below 768px.
- Conversion: every page has the nav CTA, a mid-page CTA, the EnquiryBlock and the dock (except /contact). Every CTA passes the right ?service= / ?msg=. Form works by keyboard only; success, error and WhatsApp prefill all work.
- Lighthouse mobile: Performance ≥ 90, LCP < 2.5s, CLS < 0.05, INP < 200ms on every route. Fonts via next/font with fallbacks; images AVIF/WebP with sizes; videos preload="none" + poster, play only in view; ScrollTriggers killed on route change.
- Accessibility WCAG 2.2 AA: contrast 4.5:1 in all five themes (check magenta, lime and ember on their backgrounds), reduced motion respected, visible focus, ARIA for menu/tabs/accordion/carousel, alt text from Media labels.
- SEO: unique titles/descriptions, OG images per theme, sitemap, robots, canonical, JSON-LD (Organization, 4 Services, CreativeWork per project). Themed 404: "This page doesn't exist (yet)." + four division tiles + Start a project.
- Write /PLACEHOLDERS.md listing every [placeholder] with its route and component.
```
