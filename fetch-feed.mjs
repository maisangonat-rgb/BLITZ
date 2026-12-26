// Builds feed.js for the BLITZ site from free public job APIs: Remotive and Jobicy.
// Both require a link back to the original posting and the source named. Run daily by GitHub Actions.
import { readFileSync, writeFileSync } from "node:fs";

const MAX_LISTINGS = 40;
const UA = { "User-Agent": "BLITZ-feed/1.0 (blitzhub0@gmail.com)" };
// Only keep jobs whose location rule could include someone in Nigeria.
const ELIGIBLE = /worldwide|anywhere|global|africa|nigeria/i;

const MAP = [
  [/marketing/i, "Digital Marketing", "Digital marketing"],
  [/customer|support/i, "Administration", "Administration"],
  [/\bai\b|data/i, "AI & Data", "AI & Data"],
  [/software|engineer|devops|qa|developer/i, "Technology", "Technology"],
];
const pick = (text) => MAP.find(([re]) => re.test(text || ""));
const clean = (html) => String(html || "")
  .replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'")
  .replace(/\s+/g, " ").trim();
const snippet = (t, n = 200) => t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n)) + "\u2026";
const day = (d) => d.toISOString().slice(0, 10);
const closeDate = (posted, days) => day(new Date(posted.getTime() + days * 864e5));

function build(src, j, f, today, openDays) {
  const posted = new Date(f.posted || Date.now());
  if (isNaN(posted)) return null;
  const closes = closeDate(posted, openDays);
  if (closes < today) return null;
  return {
    id: src.id + "-" + j.id, demo: false, auto: true,
    title: clean(f.title), category: f.hit[1], tag: f.hit[2], mode: "Remote",
    region: clean(f.region) || "Location rule on the listing",
    summary: snippet(clean(f.text)) || "See the full description at the source.",
    employer: clean(f.employer), source: src.name, checked: today,
    applyUrl: f.url, closes, posted: day(posted),
  };
}

export function fromRemotive(data, now = new Date()) {
  const today = day(now), out = [];
  for (const j of data.jobs || []) {
    const hit = pick(j.category), region = j.candidate_required_location || "";
    if (!hit || !ELIGIBLE.test(region) || !/^https:\/\/remotive\.com\//.test(j.url || "")) continue;
    const r = build({ id: "r", name: "Remotive" }, j,
      { title: j.title, hit, region, text: j.description, employer: j.company_name, url: j.url, posted: j.publication_date }, today, 30);
    if (r) out.push(r);
  }
  return out;
}

export function fromJobicy(data, now = new Date()) {
  const today = day(now), out = [];
  for (const j of data.jobs || []) {
    const industry = [].concat(j.jobIndustry || []).join(" ");
    const hit = pick(industry) || pick(j.jobTitle);
    const geo = [].concat(j.jobGeo || []).join(", ");
    if (!hit || !ELIGIBLE.test(geo) || !/^https:\/\/jobicy\.com\//.test(j.url || "")) continue;
    const r = build({ id: "j", name: "Jobicy" }, j,
      { title: j.jobTitle, hit, region: geo, text: j.jobExcerpt || j.jobDescription, employer: j.companyName, url: j.url, posted: String(j.pubDate || "").replace(" ", "T") }, today, 14);
    if (r) out.push(r);
  }
  return out;
}

export function merge(lists) {
  const seen = new Set(), all = lists.flat().sort((a, b) => b.posted.localeCompare(a.posted));
  return all.filter((x) => {
    const k = (x.title + "|" + x.employer).toLowerCase();
    if (seen.has(k)) return false; seen.add(k); return true;
  }).slice(0, MAX_LISTINGS);
}

async function getJson(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(url + " returned " + res.status);
  return res.json();
}

async function main() {
  const results = [];
  const sources = [
    ["Remotive", process.env.REMOTIVE_FILE, "https://remotive.com/api/remote-jobs", fromRemotive],
    ["Jobicy", process.env.JOBICY_FILE, "https://jobicy.com/api/v2/remote-jobs?count=100", fromJobicy],
  ];
  let failures = 0;
  for (const [name, file, url, fn] of sources) {
    try {
      const data = file ? JSON.parse(readFileSync(file, "utf8")) : await getJson(url);
      if (!Array.isArray(data.jobs)) throw new Error("Unexpected response shape");
      const list = fn(data); results.push(list); console.log(name + ":", list.length, "eligible listings");
    } catch (e) { failures++; console.error(name + " failed:", e.message); }
  }
  if (failures === sources.length) process.exit(1); // keep yesterday's feed.js if everything failed
  const jobs = merge(results);
  writeFileSync(process.env.FEED_OUT || "feed.js",
    "// Written automatically by scripts/fetch-feed.mjs. Do not edit by hand.\n" +
    "const feedJobs = " + JSON.stringify(jobs, null, 1) + ";\n" +
    'const feedUpdated = "' + day(new Date()) + '";\n');
  console.log("Wrote", jobs.length, "listings");
}
if (process.argv[1] && process.argv[1].endsWith("fetch-feed.mjs")) main();
