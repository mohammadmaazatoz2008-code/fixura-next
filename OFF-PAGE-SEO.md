# Off-page SEO plan for Fixura

Off-page SEO is the work done outside the website: getting trusted sites to mention and link to Fixura, and getting real customers to talk about it. The website can't do this by itself. This plan lists what to do, in order, and what to avoid.

What the website already does to support it:

- Every page has one address (canonical), so links from other sites all count towards the same page.
- Organization data (name, logo, phone, Dubai) is in the page code, so Google can match Fixura to its profiles.
- `data/site.ts` has three blank settings: `SOCIAL`, `GOOGLE_PROFILE_URL` and `GOOGLE_REVIEW_URL`. Fill them in once the profiles exist. They then appear in the footer and in Google's data with no other changes. Rebuild (or push to `main`) after editing.
- `REVIEWS` in `data/site.ts` shows real customer reviews on the home page. Only add reviews you have permission to publish.

## 1. Do first (week 1)

**Use the same details everywhere (NAP).** Business name "Fixura", phone +971 55 250 0497, website https://www.fixura.ae, and "Dubai". Copy them exactly on every profile. Different spellings make Google trust the listing less.

1. **Google Business Profile.** This matters most for local search in Dubai. Choose "service area" if customers don't visit an office. Google may ask you to verify by video, phone or postcard. Add the services, photos of real jobs and your website. Put the profile link in `GOOGLE_PROFILE_URL`.
2. **Google review link.** In the profile, copy the "Ask for reviews" link into `GOOGLE_REVIEW_URL`. Send it to customers on WhatsApp after each finished job.
3. **Bing Places and Apple Business Connect.** Same details, free, about 15 minutes each.
4. **Social profiles you will actually use.** Instagram, Facebook and LinkedIn suit a home services business. YouTube if you make videos. Add them to `SOCIAL`. An abandoned profile looks worse than none.

## 2. Do steadily (every month)

- **Reviews.** Ask every happy customer, right after the job. Reply to every review, good or bad. Never write or buy reviews yourself.
- **Before and after posts.** Real jobs with permission from the customer. Post on Instagram and Facebook, and add the same photos to Google Business Profile.
- **Customer questions.** Answer real questions in local Facebook groups and on Reddit (r/dubai) only when you can help, say who you are, and don't just drop links.
- **Useful guides.** For example "How often should you service your AC in Dubai?" Good guides get linked by other sites. Tell me when you want a guide page built.
- **Short videos.** A two-minute clip of a job or a tip, on YouTube and Instagram. Link to the matching service page from the description.

## 3. Worth trying after that

- **UAE business directories.** Choose a few well-known ones and make sure each listing has the exact same details. Five good listings beat fifty poor ones.
- **Home-service marketplaces.** Listing on a marketplace can bring customers, though the link often doesn't count for SEO. Check their fees and rules first.
- **Partners.** Property managers, estate agents, interior designers and fit-out firms. Offer to be their repair contact and ask for a link from their website's "partners" or "recommended" page.
- **Local news and blogs.** A short story about something real, such as a new service, a seasonal AC-checking tip or a finished project. Write to one editor at a time.
- **Case studies.** One real job, with photos and the customer's permission. I can build these as pages on the site.

## 4. Avoid

These can get the site penalised by Google or wasted time:

- Buying links or paying for "guaranteed backlinks".
- Submitting to hundreds of directories, or posting comments on blogs just to leave a link.
- Fake reviews, or a reward in return for a 5-star review.
- Copying your articles onto many sites ("syndication") without a link back to the original.
- Giveaways or contests in exchange for links. In Dubai, promotions like this may need a permit and paid influencer posts may need licences, so check the current rules first.
- Exact-match anchor text on every link, like "best AC repair Dubai". Mix in the brand name and plain links.

## 5. Not realistic or not useful for Fixura

- **.edu and .gov links.** A Dubai home services company has no natural reason to get them.
- **HARO and press requests.** The service has changed hands and formats before, so check what is running today. They suit experts with news to share more than a service business.
- **Podcasts, webinars, Slack and Discord communities.** Only if you already have a topic and an audience. Low return for most service businesses.

## 6. Check your progress

- **Google Search Console.** Links report shows who links to you. Send me the verification code and I'll add it to the site.
- **Google Business Profile.** Calls, WhatsApp taps and direction requests.
- **Link reclamation.** If the old Cloudflare site (`fixura.pages.dev`) got any links, redirect it to https://www.fixura.ae so they count here. That change is in Cloudflare, not in this project.
