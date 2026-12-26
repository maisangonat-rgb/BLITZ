const $ = id => document.getElementById(id);
const preview=new URLSearchParams(location.search).has("preview"); // add ?preview=1 to the address to see sample listings
const today=new Date().toISOString().slice(0,10);
// A listing with closes:"YYYY-MM-DD" disappears automatically after that date.
const auto=(typeof feedJobs!=="undefined"&&Array.isArray(feedJobs))?feedJobs:[];
const pool=preview?jobs:[...jobs,...auto].filter(j=>!j.demo&&(!j.closes||j.closes>=today));
const grid=$("jobGrid"), searchInput=$("searchInput"), locationFilter=$("locationFilter"), sortSelect=$("sortSelect"),
      emptyState=$("emptyState"), resultCount=$("resultCount"), savedToggle=$("savedToggle"), dlg=$("jobDialog");
let activeCategory="All", savedOnly=false, checkedOnly=false, saved=new Set();
try{ saved=new Set(JSON.parse(localStorage.getItem("blitz-saved")||"[]").map(String)); }catch(e){}
const persist=()=>{ try{ localStorage.setItem("blitz-saved",JSON.stringify([...saved])); }catch(e){} };
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function renderJobs(){
  const q=searchInput.value.trim().toLowerCase(), loc=locationFilter.value;
  let list=pool.filter(j=>
    (activeCategory==="All"||j.category===activeCategory) &&
    (loc==="all"||j.mode===loc) &&
    (!savedOnly||saved.has(String(j.id))) &&
    (!checkedOnly||!j.auto) &&
    [j.title,j.category,j.tag,j.summary].join(" ").toLowerCase().includes(q));
  if(sortSelect.value==="az") list=[...list].sort((a,b)=>a.title.localeCompare(b.title));
  else list=[...list].sort((a,b)=>(a.auto?1:0)-(b.auto?1:0)); // checked listings first
  grid.innerHTML=list.map(j=>`
    <article class="job-card">
      <div class="card-top"><span class="job-type">${esc(j.tag)}</span>${j.auto?'<span class="badge-auto">Auto-listed &middot; via ${esc(j.source)}</span>':'<span class="badge-checked">Checked by BLITZ</span>'}
        <button type="button" class="save ${saved.has(String(j.id))?"on":""}" data-save="${j.id}" aria-pressed="${saved.has(String(j.id))}" aria-label="${saved.has(String(j.id))?"Remove":"Save"} ${esc(j.title)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button></div>
      <h3>${esc(j.title)}</h3>
      <p class="job-meta"><span class="mode mode-${j.mode.toLowerCase().replace("-","")}">${esc(j.mode)}</span> ${esc(j.region)}</p>
      <p class="job-sum">${esc(j.summary)}</p>
      <button type="button" class="view" data-view="${j.id}">View listing</button>
    </article>`).join("");
  emptyState.hidden=list.length!==0;
  resultCount.textContent=list.length+(list.length===1?" listing":" listings");
  $("savedCount").textContent=saved.size;
}
function setCategory(cat){
  activeCategory=cat;
  document.querySelectorAll("#categoryFilters [data-category]").forEach(b=>{
    const on=b.dataset.category===cat; b.classList.toggle("active",on); b.setAttribute("aria-pressed",on);
  });
}
$("categoryFilters").addEventListener("click",e=>{
  const btn=e.target.closest("[data-category]"); if(!btn) return;
  setCategory(btn.dataset.category); renderJobs();
});
const checkedToggle=$("checkedToggle");
if(checkedToggle) checkedToggle.addEventListener("click",()=>{
  checkedOnly=!checkedOnly; checkedToggle.classList.toggle("active",checkedOnly); checkedToggle.setAttribute("aria-pressed",checkedOnly); renderJobs();
});
savedToggle.addEventListener("click",()=>{
  savedOnly=!savedOnly; savedToggle.classList.toggle("active",savedOnly); savedToggle.setAttribute("aria-pressed",savedOnly); renderJobs();
});
grid.addEventListener("click",e=>{
  const s=e.target.closest("[data-save]"), v=e.target.closest("[data-view]");
  if(s){ const id=String(s.dataset.save); saved.has(id)?saved.delete(id):saved.add(id); persist(); renderJobs(); }
  if(v){
    const j=pool.concat(jobs).find(x=>String(x.id)===String(v.dataset.view));
    $("dlgTag").textContent=j.tag; $("dlgTitle").textContent=j.title;
    $("dlgMeta").textContent=j.mode+" \u00b7 "+j.region; $("dlgSummary").textContent=j.summary;
    const box=$("dlgNote");
    const report='<br><a class="apply" href="mailto:blitzhub0@gmail.com?subject='+encodeURIComponent("BLITZ listing report: "+j.title)+'">Report a problem with this listing</a>';
    if(j.auto){
      const safe=/^https:\/\/(remotive|jobicy)\.com\//i.test(j.applyUrl)?j.applyUrl:"#";
      box.innerHTML="<b>Auto-listed from "+esc(j.source)+".</b> "+esc(j.employer)+" \u00b7 "+esc(j.region)+"<br>BLITZ has not checked this employer or its eligibility rules. Read the full posting on "+esc(j.source)+", confirm that applicants in your country are accepted, and never pay to apply.<br><a class=\"apply\" href=\""+esc(safe)+"\" target=\"_blank\" rel=\"noopener noreferrer\">View on "+esc(j.source)+" and apply</a>"+report;
    } else if(j.demo){ box.innerHTML="<b>Sample listing.</b> Live listings show the employer, source, date checked and an official apply link here."+report; }
    else{
      const safe=/^https?:\/\//i.test(j.applyUrl)?j.applyUrl:"#";
      box.innerHTML="<b>"+esc(j.employer)+"</b><br>Source: "+esc(j.source)+" \u00b7 Checked: "+esc(j.checked)+"<br><a class=\"apply\" href=\""+esc(safe)+"\" target=\"_blank\" rel=\"noopener noreferrer\">Apply on the official page</a>"+report;
    }
    dlg.showModal();
  }
});
dlg.addEventListener("click",e=>{ if(e.target===dlg) dlg.close(); });
searchInput.addEventListener("input",renderJobs);
locationFilter.addEventListener("change",renderJobs);
sortSelect.addEventListener("change",renderJobs);
$("resetBtn").addEventListener("click",()=>{
  searchInput.value=""; locationFilter.value="all"; sortSelect.value="default"; savedOnly=false; checkedOnly=false;
  if(checkedToggle){checkedToggle.classList.remove("active");checkedToggle.setAttribute("aria-pressed","false");}
  savedToggle.classList.remove("active"); savedToggle.setAttribute("aria-pressed","false"); setCategory("All"); renderJobs();
});
$("heroSearch").addEventListener("submit",e=>{
  e.preventDefault(); searchInput.value=$("heroInput").value; renderJobs();
  $("opportunities").scrollIntoView({behavior:"smooth"});
});
document.querySelectorAll("[data-quick]").forEach(a=>a.addEventListener("click",()=>{ setCategory(a.dataset.quick); renderJobs(); }));

const menuToggle=$("menuToggle"), nav=$("mainNav");
menuToggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open"); menuToggle.setAttribute("aria-expanded",open); menuToggle.setAttribute("aria-label",open?"Close menu":"Open menu");
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{ nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded","false"); }));
const header=document.querySelector(".site-header");
addEventListener("scroll",()=>header.classList.toggle("scrolled",scrollY>8),{passive:true});
$("year").textContent=new Date().getFullYear();
if(!pool.length){ $("listingsUI").hidden=true; $("comingSoon").hidden=false; }
else{
  $("demoNote").hidden=!pool.some(j=>j.demo); $("demoLabel").hidden=!pool.some(j=>j.demo);
  if(typeof lastChecked==="string"&&lastChecked&&!preview){ $("checkedLabel").textContent="Listings checked "+lastChecked; $("checkedLabel").hidden=false; }
  if(pool.some(j=>j.auto)){ const fn=$("feedNote"); fn.hidden=false; if(typeof feedUpdated==="string"&&feedUpdated) fn.querySelector("span").textContent=" Last automatic update: "+feedUpdated+"."; }
  renderJobs();
}

// Contact form: opens the visitor's email app with the message filled in (no server needed).
// To send straight to a form service instead, set FORM_ENDPOINT to your Formspree/Getform URL.
const CONTACT_EMAIL="blitzhub0@gmail.com", FORM_ENDPOINT="";
const form=$("employerForm");
if(form) form.addEventListener("submit",async e=>{
  e.preventDefault();
  const d=Object.fromEntries(new FormData(form)), status=$("formStatus");
  if(d.website) return; // honeypot
  if(FORM_ENDPOINT){
    try{
      const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d)});
      if(!r.ok) throw 0; form.reset(); status.textContent="Thanks. We have your message and will reply by email."; return;
    }catch(err){ status.textContent="Sorry, that did not send. Please email us directly at "+CONTACT_EMAIL+"."; return; }
  }
  const body="Name: "+d.name+"\nOrganisation: "+d.org+"\nEmail: "+d.email+"\n\n"+d.message;
  location.href="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent("BLITZ employer enquiry: "+d.org)+"&body="+encodeURIComponent(body);
  status.textContent="Your email app should open with the message ready to send. If it does not, write to "+CONTACT_EMAIL+".";
});

// Email list. Until you connect an email service, the form opens the visitor's email app with a
// subscribe request addressed to you. To connect a service (e.g. Buttondown or MailerLite),
// paste its form-post address below, for example:
// "https://buttondown.com/api/emails/embed-subscribe/YOUR-USERNAME"
const SUBSCRIBE_ACTION="";
const sub=$("subscribeForm");
if(sub){
  const st=$("subStatus");
  if(SUBSCRIBE_ACTION){
    sub.action=SUBSCRIBE_ACTION; sub.method="post"; sub.target="_blank";
    sub.addEventListener("submit",()=>{ st.textContent="Thanks. Check your inbox to confirm your subscription."; });
  }else{
    sub.addEventListener("submit",e=>{
      e.preventDefault();
      const email=new FormData(sub).get("email");
      location.href="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent("Subscribe me to BLITZ weekly listings")+"&body="+encodeURIComponent("Please add this address to the weekly email list: "+email+"\nI agree to receive the weekly email and understand I can unsubscribe at any time.");
      st.textContent="Your email app should open with the request ready to send. If it does not, write to "+CONTACT_EMAIL+".";
    });
  }
}
