# BLITZ weekly listing checklist

Do this once a week (about 20 minutes). Pick a fixed day, for example Monday.

## 1. Clean out (5 min)
- [ ] Open every apply link in `jobs.js`. Is the page still live and accepting applications?
- [ ] Remove anything closed, filled, moved or that now asks applicants for money.
- [ ] Add `closes:"YYYY-MM-DD"` to any listing with a known deadline. It then hides itself automatically.

## 2. Find new opportunities (10 min)
Search by BLITZ category on:
- OpenTrain (opentrain.ai/jobs/country/nigeria/) for AI and data roles
- Jobberman (jobberman.com, filter by Remote) for administration, marketing and graduate roles
- Employers' own careers pages whenever you can reach them

## 3. Verify each new listing before adding it
- [ ] The apply link opens on the employer's or programme's real page.
- [ ] No fee is asked at any stage. If one is, do not list it.
- [ ] You can name the employer and a real website or company page.
- [ ] Contact details are a company domain, not only a free email or a chat app.
- [ ] Pay, work mode and who can apply match the posting. Write them exactly.
- [ ] Anything vague or too good to be true: leave it out.

## 4. Publish (5 min)
- [ ] Copy an existing block in `jobs.js`, give it a new `id`, and set `demo:false`, `employer`, `source`, `checked` (today) and `applyUrl`.
- [ ] Update `lastChecked` at the bottom of the file to today's date.
- [ ] On GitHub: open `jobs.js`, tap the pencil icon, paste, then Commit changes. The site updates in a minute or two.
- [ ] Open the live site and click two listings to confirm they work.

## Rules BLITZ keeps
- Link only to the official application page.
- Show pay and eligibility as written, including when pay is low.
- Remove a listing as soon as you cannot confirm it.
- Act on scam reports sent to blitzhub0@gmail.com within a day.

## Auto-listed jobs
- Open the Actions tab once a week and confirm "Update job feed" is succeeding (green tick).
- Skim the auto-listed jobs on the live site. If one looks wrong or suspicious, tell us at blitzhub0@gmail.com or add its id to a block list (ask for help).
- A job you have checked yourself can be copied into `jobs.js` as a normal listing.
