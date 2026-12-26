const key="blitz-learn-done";let done=new Set();
try{done=new Set(JSON.parse(localStorage.getItem(key)||"[]"));}catch(e){}
const buttons=[...document.querySelectorAll(".done")];
function paint(){
  buttons.forEach(b=>{const on=done.has(b.dataset.key);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.textContent=on?"Done \u2713":"Mark as done";});
  const p=document.getElementById("progress");
  p.textContent=done.size?done.size+" of "+buttons.length+" courses marked done on this device":"";
}
buttons.forEach(b=>b.addEventListener("click",()=>{
  const k=b.dataset.key;done.has(k)?done.delete(k):done.add(k);
  try{localStorage.setItem(key,JSON.stringify([...done]));}catch(e){}paint();
}));
paint();
