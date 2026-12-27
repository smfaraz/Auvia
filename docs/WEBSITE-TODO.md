# Auvia website: to-do list

Open items from the Doctor Marketing handoff (Content Review Dec 16, 2026; Get Started guide Dec 17, 2026;
README and LAUNCH-SEO.md). Updated December 22, 2026.

## Waiting on Auvia (message drafted)

- [ ] Approve or remove the sections on `/unapproved-sections` (hidden from the live site until then).
- [ ] Review and approve the 16 extra Spanish pages (only 8 Spanish pages were in the approved copy).
- [x] Approve keeping the current photos until real center photos arrive (LAUNCH-SEO.md, "Image plan"). Approved by Auvia, December 22, 2026.
- [ ] New Family Guide PDF: taken down December 23, 2026 because it has claims that are not in the approved copy (telehealth, parent portal, weekly reports, 15–40 hours, viewing windows, community events). The old file is in git history; put a corrected version back once Auvia approves it.
- [ ] Story behind the Auvia name (replaces "Our name" on /about) and the owner story.
- [x] Fonts, as in the guide: headings use Fredoka until the Rabie files arrive, paragraphs are 17px (December 23, 2026). Small text, menus and forms use Inter so they are easy to read.
- [ ] Real center photos: entrance, therapy room, calm room, play room, learning materials, in-home kit, coaching space, and the two blog images.
- [ ] Auvia's own Facebook, Instagram and LinkedIn addresses (`src/site/facts.ts`, `SOCIAL`). The footer icons stay hidden until each address is added.
- [ ] Approval of the 16 Spanish pages translated by the web team (the other 8 use Doctor Marketing's wording).
- [ ] Google Business Profile map pin (latitude and longitude) for the clinic schema (`src/site/facts.ts`, `GEO`).
- [ ] Job postings: real posting date and full or part time for each role (`src/site/routes.ts`, `JOBS_DATE_POSTED`, `JOB_ROLES`).
- [ ] Parent coaching wording: "twice-monthly" vs "how often is set at the assessment".
- [ ] Tell us when Parkland, Cigna, Wellpoint or TRICARE become active.

## Email system and spam protection (code built, needs accounts)

The code is in `api/lead-notify.js`, `src/site/notify.tsx`, `src/site/LeadForm.tsx` and `src/site/ReferralForm.tsx`.
It does nothing until these are set in Vercel (Project > Settings > Environment Variables), then redeploy:

- [ ] Resend account (free tier is enough), verify the auviatherapy.com sending domain.
  - `RESEND_API_KEY`
  - `ALERT_EMAIL_FROM` e.g. `Auvia Website <website@auviatherapy.com>`
  - `ALERT_EMAIL_TO` (default `admin@auviatherapy.com`; confirm with Auvia)
- [ ] Cloudflare Turnstile site (free): add www.auviatherapy.com.
  - `VITE_TURNSTILE_SITE_KEY` (public key, used by the form)
  - `TURNSTILE_SECRET_KEY` (secret key, used by the server)
  - The welcome email to families is only sent when Turnstile is on, so the form can't be used to email strangers.
- [ ] Test: send one English and one Spanish enquiry and one referral; check the alert (no answers in it) and the welcome email.

## Health information storage (decision for Auvia's compliance lead)

- [ ] The Get Started guide asks that form answers (diagnosis, insurance, child's age) be stored in a "HIPAA-ready"
  service with a signed BAA (Business Associate Agreement: a contract where the provider promises to protect health
  information). Today the answers are stored in Firebase (Google Cloud). Options: sign Google Cloud's BAA for the
  Firebase project, or move the form to a HIPAA form tool that signs a BAA. Auvia's compliance lead should decide.

## Security (before launch)

- [ ] Publish `firestore.rules` in the Firebase console: invited admins must now have a verified email. The change does nothing until it is published.
- [ ] Facebook (Meta) pixel runs on every page, including the diagnosis page. Auvia to decide; turning it off until then is recommended.
- [ ] Accessibility page says the site was tested with JAWS, NVDA and other tools. Auvia to confirm, or remove it.
- [ ] Firebase 13 upgrade: the last high-severity package warnings are in a part of Firebase that only runs on servers, not in the website.

## Tracking and search (later)

- [ ] GA4: create the property, set `VITE_GA4_ID` in Vercel (events are already coded: `generate_lead`, `click_to_call`).
- [ ] Google Search Console and Bing Webmaster Tools: verify the site and submit `https://www.auviatherapy.com/sitemap.xml`.
- [ ] Meta Conversions API (server-side "Lead" event) instead of the browser pixel; review whether the pixel should run on health pages.

## SEO and technical (later)

- [ ] Blog images: the Article schema points to `/images/blog/texas-medicaid-aba-therapy.webp` and `/images/blog/after-autism-diagnosis-next-steps.webp`; add the files.
- [ ] Vercel domains: make auviatherapy.com → www a permanent redirect (301/308; it is 307 today).
- [ ] After deploy: check auviat.vercel.app 301s to www (rule is in `vercel.json`).
- [ ] Block search engines on the staging site.
- [x] Real 404 status for unknown addresses (December 23, 2026; check once after deploy).
- [x] Speed: each page loads only its own code and is no longer drawn twice. Main content on a simulated slow phone: Home 2.0 s, Start here 1.4 s, In-home 1.7 s (target 2.5 s). Run PageSpeed Insights after deploy.
- [ ] Run Google's Rich Results Test on Home, Irving center, FAQ, service pages, posts and Careers.
- [ ] Accessibility contrast audit (WCAG AA).
- [ ] Breadcrumb names: replace with `breadcrumb-names.csv` if Doctor Marketing sends it.
- [ ] Auvie chat assistant answers in English only; the family guide PDF is English only.

## Done (for reference)

Logo and brand mascot, Fredoka headings, animated orange Auvie without pop-ups, phone number in every header,
EN | ES switch with memory, 24 Spanish pages, approved copy and facts, new pages and URLs, 301 redirects,
pre-rendering, sitemap, robots.txt for AI search, schema, the site-wide form, referral form, unapproved sections moved
to `/unapproved-sections`.
