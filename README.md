# BLITZ by MAISANGO TECHNOLOGIES — MVP starter

This is a mobile-responsive static website prototype for the BLITZ career and opportunity platform.

## Included
- Responsive homepage and navigation
- Searchable demo opportunity cards
- Category and work-mode filters
- Career-centre, employer and community sections
- No backend, account system, live vacancies or payment processing

## Run locally
Open `index.html` in a browser. For a local development server, use Python:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Before public launch
1. Replace all fictional demo listings with opportunities checked against official sources.
2. Replace `hello@YOURDOMAIN.com` with a real company email.
3. Replace the WhatsApp placeholder URL with an official community invite.
4. Add approved Privacy Policy, Terms of Use, Cookie Notice and contact details.
5. Add a secure backend, administrator login, moderation workflow and database before accepting user accounts or employer submissions.
6. Configure HTTPS, backups, security monitoring and analytics.
7. Confirm the company and BLITZ brand names are legally cleared before publishing as registered entities.

## Suggested next technical phase
Use a managed PostgreSQL backend (e.g. Supabase), a web application framework (e.g. Next.js), and later a shared React Native/Expo mobile app. Keep the job records and verification workflow in one shared backend.

## Brand
- Parent: MAISANGO TECHNOLOGIES (proposed; registration/name clearance pending)
- Product: BLITZ (proposed; trademark/domain clearance pending)
- Primary navy: #10243F
- Gold: #E9B65A
- Light background: #F5F7FA

This prototype is provided as a starting point, not a production-ready recruitment platform.

## Pro upgrade notes
- Sticky blurred header, search-led hero, "how it works", FAQ, richer footer
- Listings: save/bookmark (kept in the browser), sort, result count, detail dialog replacing alert()
- Accessibility: skip link, visible focus, aria-pressed filters, reduced-motion support
- SEO: description and Open Graph tags, SVG favicon
- Edit listings in jobs.js. Set CONTACT_EMAIL (and optional FORM_ENDPOINT) at the bottom of app.js
- privacy.html and terms.html are draft templates: fill the [brackets] and get a lawyer to review
- Still to do before launch: verified listings, legal review, deploy

## After you publish
- Replace YOURSITE in sitemap.xml and robots.txt, and make the og:image / twitter:image URLs in index.html full addresses (https://.../og-image.png).
- No verified listings yet? The site automatically shows a "listings on the way" panel. Add ?preview=1 to the address to see the sample listings.
- Weekly routine: see LISTING_CHECKLIST.md. Add closes:"YYYY-MM-DD" to a listing to hide it after its deadline.

## Automatic listings (Remotive and Jobicy)
- `scripts/fetch-feed.mjs` + `.github/workflows/update-feed.yml` refresh `feed.js` once a day from the free public APIs of Remotive and Jobicy. Jobicy jobs expire after 14 days, Remotive's after 30.
- Only remote jobs in marketing, customer service, data and software whose location rule includes Worldwide, Africa or Nigeria are kept. Each expires 30 days after posting.
- Auto-listed jobs are labelled and link back to their source, as both providers' terms require. Do not remove the attribution.
- Setup on GitHub: Settings > Actions > General > Workflow permissions > "Read and write permissions". If the web uploader skipped the hidden `.github` folder, create `.github/workflows/update-feed.yml` with "Add file > Create new file" and paste the contents.
- Test: Actions tab > "Update job feed" > Run workflow.

## About page and email list
- `about.html` explains how listings are checked. Edit it if your process changes, and add a founder name or photo where the comment says.
- The email box opens the visitor's email app until you connect a service. To connect one, set SUBSCRIBE_ACTION in app.js and name the service in privacy.html.

- Founder note: edit the text in about.html and the short version in the About section of index.html. Replace founder.jpg to change the photo.
