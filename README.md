# Fixura website (Next.js)

The Fixura site for home maintenance, repairs, fit-out and CCTV in Dubai, built with Next.js 16, TypeScript and Tailwind CSS 4.
It builds to plain HTML/CSS/JS files (a static export), hosted on Cloudflare Pages.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install packages (first time only) |
| `npm run dev` | Work on the site at http://localhost:3000 with live reload |
| `npm run build` | Build the site into `out/` |
| `npm run preview` | Serve the built `out/` folder at http://localhost:3000 |
| `npm test` | Run all checks against the built site (build first) |
| `npm run lint` | Check the code |

`npm test` uses the Chrome installed on this computer. It checks every page on phone (390px), tablet (768px) and desktop (1320px):

- no sideways scrolling, no errors, no missing files and no duplicate ids
- 44px tap targets on phones and tablets
- every internal link and `#anchor`
- search and share tags, `sitemap.xml` and `robots.txt`
- the quote form with empty, wrong and correct details, up to the review screen. Nothing is ever sent.
- the repair list, the menu, the room finder, the service names and the contact details

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, hours | `data/site.ts` (`CONTACT`) |
| Customer reviews (the section stays hidden while empty) | `data/site.ts` (`REVIEWS`) |
| Website address for search and share tags | `.env.production` (see `.env.example`) |
| Services, service pages, menu, footer, quote-form options | `data/services.ts` |
| Home cards, room finder, CCTV planner, Get a quote page text, before/after, FAQs, steps, repair-list jobs | `data/content.ts` |
| Colours, fonts, breakpoints, shared styles | `app/globals.css` |
| Icons | `components/icons.ts` |
| Images | `public/assets/images/` |

After a change, run `npm run build` (and `npm test`), then deploy.

### Services

Each category in `data/services.ts` becomes a page at `/<slug>`, a column in the Services menu (first 5 items, then "View all"), a footer link, an "All services" chip and a group in the quote form. The quote-form value of a whole category is its `key`; for one service it is `key/id`. An item with `urgent: true` ticks "This is urgent" when its quote button is pressed.

### Before/after images

These are labelled "Project concepts". To use real photos, replace each pair at the same size and crop:

| Project | Before | After | Size |
| --- | --- | --- | --- |
| Kitchen | `before-kitchen.webp` | `kitchen.webp` | 1672 × 941 |
| Villa | `before-villa.webp` | `villa.webp` | 1816 × 866 |
| Office | `before-office.webp` | `office.webp` | 1586 × 992 |

The text for each project is in `PROJECTS` in `data/content.ts`. The Appliance repair page uses `kitchen.webp` as a stand-in banner.

## Before launch

1. Copy `.env.example` to `.env.production` and set `NEXT_PUBLIC_SITE_URL` to your real domain.
2. Fill in the email, address and hours in `data/site.ts`.
3. Check the draft Privacy and Terms pages. The checklist is in a comment at the top of `app/privacy/page.tsx` and `app/terms/page.tsx`.
4. Add only verifiable company facts to `app/about/page.tsx`.

## Deploy (Cloudflare Pages)

```bash
npm run build
npx wrangler pages deploy out --project-name fixura --branch main
```

Use `--branch preview` instead to get a separate preview address without changing the live site.

`npm run build` also runs `scripts/fix-export-windows.mjs`. On Windows, Next.js 16.5 writes the router's prefetch files into folders instead of the file names the browser asks for, so every link prefetch would fail. The script renames them. On macOS and Linux it does nothing.
