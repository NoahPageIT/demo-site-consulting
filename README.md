# Nexus AI Consulting - Demo Site

High-converting landing page for an AI automation and security consulting firm. Dark design, services with pricing tiers, FAQ accordion, live contact form.

**Live:** [demo-site-consulting.vercel.app](https://demo-site-consulting.vercel.app)

![React](https://img.shields.io/badge/React-19-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4-teal) ![Vite](https://img.shields.io/badge/Vite-8-purple)

## Sections

- Fixed dark nav (zinc-950)
- Hero with gradient, animated badge, dual CTA
- Social proof bar (stats)
- 3 service cards with pricing and feature bullets
- 4-step process with connector line
- FAQ accordion (no library, pure React state)
- Contact form with success state (routes to owner Gmail)
- Dark footer

## Stack

React 19 + Tailwind CSS v4 + Vite 8. Contact form POSTs to a shared Next.js API (CORS-enabled, nodemailer delivery).

## Customize for a client

1. Update `SERVICES` array - change titles, prices, bullets
2. Update `PROCESS` steps
3. Update `FAQS` array
4. Swap brand name/color (`violet` → your color) in `src/App.jsx`
5. Set `VITE_CONTACT_API` in `.env`
6. `vercel --prod`

## Local dev

```bash
npm install
npm run dev
```

---

Built by [Noah Page](https://noahpageit.github.io) - [Book a call](https://demo-site-consulting.vercel.app/#contact)
