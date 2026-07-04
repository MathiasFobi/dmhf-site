# Dominica Mental Health Foundation

A small, reverent site honoring **Mami Dominica Nkie** and the Foundation
established in her name. Built for Vercel.

## What's here

- **Hero** with a full-bleed photograph of Mami
- **Our Story** — the family history, with a vintage photograph
- **Mama Africa** tribute callout
- **Mission, Vision, Values** — with two portraits of Mami (today and soul)
- **Core Objectives** — the eight commitments
- **Her Life** — a photo gallery
- **Get Involved** — Donate, Volunteer, Partner (all `mailto:` placeholders)
- **Contact** form (opens the user's mail client)

## Tech

- Next.js 15 (App Router), TypeScript, plain CSS (no framework)
- Static site — no API routes
- Build size: ~111 KB First Load JS, prerendered to 5 pages
- All photos generously shared by her family; included with permission for
  Foundation use only

## Develop

```bash
npm install
npm run dev    # http://localhost:3000
```

## Deploy to Vercel

### Option A — One-click (recommended)

1. Go to https://vercel.com/new
2. "Import" the `MathiasFobi/dmhf-site` repo
3. Framework preset: **Next.js** (auto-detected)
4. Click **Deploy**
5. (Optional) Add a custom domain in the project settings

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

## Project structure

```
app/
  layout.tsx       # root layout, metadata
  page.tsx         # the single page (hero → story → mission → objectives → gallery → get involved → contact)
  globals.css      # all styles (warm cream + gold palette, ~9 KB)
  icon.svg         # favicon (gold star in cream square)
public/
  images/          # 12 photographs of Mami, plus a README documenting each
```

## Customization checklist (when the foundation has real data)

- [ ] Replace `hello@dominicamhf.org` etc. with the foundation's real email
- [ ] Wire the contact form to a real endpoint (Resend, Postmark, or a
      Google Forms redirect) — `mailto:` is a placeholder
- [ ] Wire the Donate button to a real processor (Stripe / Donorbox /
      PayPal Giving Fund)
- [ ] Confirm the foundation's legal name + state of registration for
      the footer copyright line
- [ ] Add a real logo if the foundation has one
- [ ] Add an events / news / blog section when there's content
- [ ] Add a Press / In the News section when there are mentions
- [ ] Internationalization (French for Cameroon) if appropriate

## Credits

Built for the Dominica Mental Health Foundation, NFP. Photographs of
Mami Dominica Nkie © her family. Used with permission.

In Honor of Mami Dominica Nkie · Born July 3, 1939.
