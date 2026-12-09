# Dreamland Pictures — website v2

Next.js 15 site for Dreamland Pictures, "An Integrated Creative Growth Company".

- Design brief and page prompts: `Docs/Files/`
- Change history: `Docs/CHANGELOG-*.md` (one file per date)

## Run

```powershell
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and fill in the studio's WhatsApp, email and phone, and the Resend keys so the enquiry form can send email.

## Structure

- `app/` — routes (`/`, `/capabilities/form`, `/capabilities/build`, `/capabilities/production`, `/contact`, `/api/enquiry`), each with its own CSS file
- `app/globals.css` — design tokens and the four themes (`data-theme` = home | form | build | production)
- `app/fonts/` — Fraunces, taken from DLP v1
- `components/` — shell (nav, footer), enquiry form, interactive modules
- `content/projects.ts` — project list
- `lib/site.ts` — contact details and division list
