// BLITZ listings: edit this file to add, change or remove opportunities.
// For each listing set: demo:false, and fill employer, source, checked (YYYY-MM-DD) and applyUrl (the official page).
// category must be one of: "AI & Data", "Technology", "Digital Marketing", "Administration", "Graduate"
// mode must be one of: "Remote", "Hybrid", "On-site"
// Optional: closes:"YYYY-MM-DD" hides a listing automatically after that date.
// Remove a listing as soon as it closes or you can no longer confirm it.
const jobs = [
  {id:1,demo:false,title:"AI Data Collector / POV Video Contributor",category:"AI & Data",tag:"AI & Data",mode:"Remote",region:"Open to applicants in Nigeria",
   summary:"Record hands-free, first-person videos of everyday household tasks in Nigeria, narrating in English. Pays $10 to $23 per hour of approved footage. Part-time and flexible. Apply through OpenTrain, which may place you with a client project.",
   employer:"OpenTrain AI",source:"OpenTrain (posted 23 Dec 2026)",checked:"2026-12-24",
   applyUrl:"https://www.opentrain.ai/jobs/ai-data-collector-pov-video-contributor-nigeria--cmy0qro0r000008jvmlwvdh5s/"},
  {id:2,demo:false,title:"Image Editing QA Reviewer",category:"AI & Data",tag:"AI & Data",mode:"Remote",region:"Nigeria and 11 other countries",
   summary:"Review AI-edited images for accuracy and defects on a project of about 7 weeks, 20+ hours a week. Pay is $1.50 per reviewed task, so check the rate carefully before applying. Applications go through OpenTrain.",
   employer:"OpenTrain AI",source:"OpenTrain (posted 17 Dec 2026)",checked:"2026-12-24",
   applyUrl:"https://www.opentrain.ai/jobs/image-editing-qa-reviewer--cmxrspsp5000502qe4z4pnfxq/"},
  {id:3,demo:false,title:"Data Entry and Image Recognition Specialist",category:"AI & Data",tag:"AI & Data",mode:"Remote",region:"Open to applicants in many countries",
   summary:"Remote typing, data entry and image recognition tasks, under 20 hours a week. Beginners with basic English and computer skills are welcome. Pay is $5.41 per hour. Applications go through OpenTrain.",
   employer:"OpenTrain AI",source:"OpenTrain (posted 20 Dec 2026)",checked:"2026-12-24",
   applyUrl:"https://www.opentrain.ai/jobs/data-entry-and-image-recognition-specialist--cmxvlest3000008l2q9zq8o2g/"},
  {id:4,demo:false,title:"Virtual Assistant",category:"Administration",tag:"Administration",mode:"Remote",region:"Applicants must be based in Nigeria",
   summary:"Support teammates with calendars, a shared inbox and simple documents. Weekday hours in Nigeria time. Pay is NGN 220,000 to 350,000 per month. Needs clear English, a computer and reliable internet.",
   employer:"Ocean Grove RV Resort",source:"Jobberman (updated 23 Dec 2026)",checked:"2026-12-24",
   applyUrl:"https://www.jobberman.com/listings/virtual-assistant-vdxv6v"},
  {id:5,demo:false,title:"Digital Marketing Specialist",category:"Digital Marketing",tag:"Digital marketing",mode:"Remote",region:"Nigeria",
   summary:"Full-time remote role reporting to the Sales Manager and leading content creators and a social media manager. Entry level with about 2 years of experience. Pay is N200,000 to N250,000.",
   employer:"African Naturalistas",source:"Jobberman",checked:"2026-12-24",
   applyUrl:"https://www.jobberman.com/listings/digital-marketing-specialist-pgmdkx"},
  {id:6,demo:false,title:"Digital Content Support Associate",category:"Digital Marketing",tag:"Digital marketing",mode:"Remote",region:"Work from home, Nigeria",
   summary:"Contract role needing experience in social media management, customer support, content creation or digital marketing. Minimum HND and about 1 year of experience. Hours are 8 to 5.",
   employer:"Employer named on the Jobberman page",source:"Jobberman",checked:"2026-12-24",
   applyUrl:"https://www.jobberman.com/listings/digital-content-support-associate-x8qdkz"},
  {id:7,demo:false,title:"Digital Marketing Specialist, Social Media",category:"Digital Marketing",tag:"Digital marketing",mode:"Remote",region:"100% remote, full-time",
   summary:"Manage and grow social media pages for restaurant brands, working with the Digital Marketing Manager and joining monthly client check-ins. Entry level with about 2 years of experience. This is an in-house full-time role, not freelance.",
   employer:"Peanut Technologies",source:"Jobberman",checked:"2026-12-24",
   applyUrl:"https://www.jobberman.com/listings/digital-marketing-specialist-social-media-100-remote-full-time-8mvww0"},
  {id:8,demo:false,title:"Sales Management Trainee 2027",category:"Graduate",tag:"Graduate role",mode:"On-site",region:"Mowe, Ogun State, Nigeria",
   summary:"First-cohort graduate programme that develops graduates into commercial leaders in sales. Full-time, 8 to 5. Closing date reported as 31 December 2026, so confirm it on the application page.",
   employer:"SANY Nigeria",source:"Jobberman",checked:"2026-12-24",closes:"2026-12-31",
   applyUrl:"https://www.jobberman.com/listings/sales-and-marketing-management-trainee-rr7wqx"}
];

// Shown above live listings, e.g. "24 Dec 2026". Update whenever you re-check listings.
const lastChecked = "24 Dec 2026";
