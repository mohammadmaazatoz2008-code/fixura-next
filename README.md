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

`npm test` uses the Chrome installed on this computer. It checks every page on a small phone (320px), phone (390px), sideways phone (844 × 390), tablet (768px) and desktop (1320px):

- no sideways scrolling, no errors, no missing files and no duplicate ids
- 44px tap targets on phones and tablets
- every internal link and `#anchor`
- search and share tags, `sitemap.xml` and `robots.txt`
- the booking form with empty, wrong and correct details, up to the review screen. Nothing is ever sent.
- the repair list, the menu, the room finder, the service names and the contact details

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, hours (a blank one is hidden) | `data/site.ts` (`CONTACT`) |
| Customer reviews (the section stays hidden while empty) | `data/site.ts` (`REVIEWS`) |
| Website address for search and share tags | `.env.production` (see `.env.example`) |
| Services, service pages, menu, footer, quote-form options | `data/services.ts` |
| Home cards, room finder, highlights bars, CCTV extras and planner, Booking page (`/get-a-quote`) text, "Book a service" banners (a service's own is `cta` in `data/services.ts`), before/after, FAQs, steps, repair-list jobs | `data/content.ts` |
| Colours, fonts, breakpoints, shared styles | `app/globals.css` |
| Icons | `components/icons.ts` |
| Images | `public/assets/images/` |

After a change, run `npm run build` (and `npm test`), then deploy.

### Services

Each category in `data/services.ts` becomes a page at `/<slug>`, a column in the Services menu (first 5 items, then "View all"), a footer link, an "All services" chip and a group in the booking form. The quote-form value of a whole category is its `key`; for one service it is `key/id`. An item with `urgent: true` ticks "This is urgent" when its quote button is pressed.

### Before/after images

These are labelled "Project concepts". To use real photos, replace each pair at the same size and crop:

| Project | Before | After | Size |
| --- | --- | --- | --- |
| Kitchen | `before-kitchen.webp` | `kitchen-renovation-after.webp` | 1672 × 941 |
| Villa | `before-villa.webp` | `villa-renovation-after.webp` | 1816 × 866 |
| Office | `before-office.webp` | `office-fit-out-after.webp` | 1586 × 992 |

The text for each project is in `PROJECTS` in `data/content.ts`. The Appliance repair page uses `kitchen-renovation-after.webp` as a stand-in banner.

### Page design

Every page uses the same sections from `components/Sections.tsx`: the white highlights bar under the banner, cards with orange icon badges, "What's included" with two photos, numbered steps, FAQs with the "Rather talk to us?" card, and photo cards for other services. Change a section there and every page follows.

- On a service page, "What's included" comes straight after the banner. The highlights bar and the "What's included" checklist and photos are `highlights` and `included` in `data/services.ts`.
- For the other pages, the highlights bar is `HIGHLIGHTS` in `data/content.ts`.
- The CCTV page also has "Why install CCTV" and sliding photos (`CCTV_BENEFITS` and `CCTV_GALLERY` in `data/content.ts`). The sliding photos are example spaces, not finished CCTV jobs. Swap in photos of your own installations when you have them.

## Technical SEO

What is already built in, so it does not get undone by accident:

- **Titles and descriptions:** every page has its own. Titles are 50–60 characters and descriptions 140–160, and a test fails if one goes outside that or repeats another page. Service titles and descriptions are in `data/services.ts`.
- **Search tags:** canonical address, Open Graph and Twitter tags, and an `en-AE` language tag on every page (`lib/seo.ts`). Draft pages in `DRAFT_PAGES` get `noindex` and stay out of the sitemap.
- **Structured data:** Organization and WebSite on the home page, Service, BreadcrumbList and FAQPage on the service pages.
- **Crawling:** `robots.txt`, `sitemap.xml` and a real 404 page. Every page is one click from the home page.
- **Speed and safety (Vercel):** `vercel.json` sets security headers and a one-week cache for photos. Files under `/_next/static` are cached for a year by Next.js.
- **On-page:** each service page has the service name in its title, headings and FAQ heading ("Plumbing questions, answered."). Photo files are named for what they show (`plumber-fixing-pipes.webp`), and a test fails on a one-word file name. Keep that when you add photos.
- **Google tools:** set `NEXT_PUBLIC_GSC_VERIFICATION` (Search Console) and `NEXT_PUBLIC_GA_ID` (Analytics 4) in `.env.production` or the Vercel dashboard. Both stay off while empty.

## Before launch

1. Copy `.env.example` to `.env.production` and set `NEXT_PUBLIC_SITE_URL` to your real domain. `npm run build` prints a warning until you do.
2. Fill in the email, address and hours in `data/site.ts`. They stay hidden while blank.
3. Finish the draft Privacy and Terms pages, then remove them from `DRAFT_PAGES` in `data/site.ts` so search engines can list them. The checklist is in a comment at the top of `app/privacy/page.tsx` and `app/terms/page.tsx`.
4. Add only verifiable company facts to `app/about/page.tsx`.

## Deploy (Cloudflare Pages)

```bash
npm run build
npx wrangler pages deploy out --project-name fixura --branch main
```

Use `--branch preview` instead to get a separate preview address without changing the live site.

`npm run build` also runs `scripts/fix-export-windows.mjs`. On Windows, Next.js 16.5 writes the router's prefetch files into folders instead of the file names the browser asks for, so every link prefetch would fail. The script renames them. On macOS and Linux it does nothing.
