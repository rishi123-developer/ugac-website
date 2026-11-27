# UGAC — Unicorn Global AI Company

Official website for **UGAC**. Tagline: *Intelligence for What's Next.*

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** and **Lucide** icons.
It exports as a fully static site, so it deploys free on Cloudflare Pages (or Netlify, Vercel, GitHub Pages).

Pages: Home, About, Solutions, Innovation, Contact (plus a custom 404 and error boundary).

## Requirements

- Node.js 20.9 or newer (22 recommended, see `.nvmrc`)
- npm

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Other commands:

```bash
npm run build        # static production build into ./out
npm start            # serve ./out locally (http://localhost:3000)
npm run lint         # ESLint
npm run typecheck    # TypeScript
```

## Configure contact details and links

Nothing is invented. Contact email and social links are empty until you set them.

1. Copy `.env.example` to `.env.local`.
2. Fill in what you have:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your live URL (canonical links, sitemap, Open Graph) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public contact email, also used as the form's `mailto:` fallback |
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | Optional form backend URL (Formspree, Web3Forms, Basin, your own API) |
| `NEXT_PUBLIC_LINKEDIN_URL`, `_X_URL`, `_INSTAGRAM_URL`, `_GITHUB_URL` | Social links. Empty ones show a "Soon" placeholder |

These are baked in at build time, so rebuild after changing them. On Cloudflare Pages set them under
**Settings → Variables and secrets** (build variables).

### How the contact form behaves

The form validates on the client (name, email format, message length) and includes a honeypot field.

- **Endpoint set:** submits JSON `{ name, email, topic, message }` to it.
- **Only email set:** opens the visitor's email app with a pre-filled message.
- **Neither set:** shows a clear "not connected yet" message instead of pretending to send.

Static sites cannot send email on their own, so set one of the two options before launch.

## Editing content

- `src/config/site.ts` — name, tagline, navigation, contact and social config
- `src/config/content.ts` — solution areas, principles, innovation areas, roadmap text
- `src/app/*/page.tsx` — page layouts
- `src/components/` — reusable components
- `tailwind.config.ts` — colours (champagne gold `#D5BD7C`, midnight palette) and fonts
- `public/og.png` — Open Graph image (1200×630). Replace with your own artwork when ready

Content rule: describe direction and intent only. Do not add customers, partners, awards, revenue,
statistics or product launches until they are real.

## Deploy to Cloudflare Pages (free)

**Option A — Git integration (recommended)**

1. Push this project to GitHub or GitLab.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and use:
   - Framework preset: **Next.js (Static HTML Export)**
   - Build command: `npm run build`
   - Build output directory: `out`
   - Environment variable: `NODE_VERSION` = `22`
4. Add the `NEXT_PUBLIC_*` variables above, then **Save and Deploy**.

**Option B — Direct upload**

```bash
npm run build
npx wrangler pages deploy out --project-name ugac
```

Add your custom domain under the project's **Custom domains** tab, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

Security and caching headers are configured in `public/_headers`.

## Accessibility and performance notes

- Skip-to-content link, visible focus rings, keyboard-operable mobile menu (Escape closes it)
- `prefers-reduced-motion` disables reveal animations and smooth scrolling
- Fonts are self-hosted (Geist and Instrument Serif via npm), with no third-party font requests
- Static pages, no client data fetching, one small animated SVG as the hero visual
- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`, Organization JSON-LD

## Project structure

```
src/
  app/            routes, layout, metadata, error and 404 pages
  components/     Header, Footer, HeroVisual, ContactForm, shared UI
  config/         site.ts and content.ts (editable configuration)
public/           og.png, _headers
```
