// Loads PUBLISHED content from Supabase (read-only, public values only).
// If Supabase is not set up or anything fails, the built-in content stays on the page.
(function(){
const C=window.SITE_CONFIG||{},SITE="geoveld",root=document.documentElement,K=C.SUPABASE_PUBLISHABLE_KEY||"";
const secret=k=>{if(/^sb_secret_/.test(k))return true;try{return JSON.parse(atob(k.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"))).role==="service_role"}catch(e){return false}};
const ok=/^https:\/\/\S+\.supabase\.co\/?$/.test(C.SUPABASE_URL||"")&&K&&!secret(K)&&window.supabase;
window.DBX={};
window.CONTENT_READY=new Promise(done=>{
if(!ok){done();return}
root.style.visibility="hidden";let over=false;
const fin=()=>{root.style.visibility="";done()};
const t=setTimeout(()=>{over=true;fin()},2500);setTimeout(()=>{root.style.visibility=""},4000);
(async()=>{try{
const sb=window.supabase.createClient(C.SUPABASE_URL.replace(/\/$/,""),K,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
const[c,s]=await Promise.all([sb.from("content_items").select("*").eq("site",SITE).eq("status","published").order("sort"),sb.from("site_settings").select("data").eq("site",SITE).maybeSingle()]);
const d={};if(!c.error)(c.data||[]).forEach(r=>(d[r.collection]=d[r.collection]||[]).push({...r.data,id:r.id,sample:r.is_sample}));
if(!s.error&&s.data)d.settings=s.data.data||{};
if(!over){window.DBX=d;apply(d)}
}catch(e){console.warn("Content not loaded, using built-in content.",e)}
clearTimeout(t);if(!over)fin()})()});
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const e=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const img=u=>/^https:\/\/[^\s"'<>&]+$/.test(u||"")?u:"",link=u=>/^https:\/\/\S+$/.test(u||"")?e(u):"";
const num=i=>String(i+1).padStart(2,"0");
function seo(S){if(S.seoTitle)document.title=S.seoTitle;if(S.seoDesc){let m=q('meta[name=description]');if(!m){m=document.createElement("meta");m.name="description";document.head.append(m)}m.content=S.seoDesc}}
function apply(X){const S=X.settings||{};seo(S);
if(img(S.heroImg)){const h=q(".hw img");if(h){h.src=img(S.heroImg);h.removeAttribute("width");h.removeAttribute("height")}}
if(img(S.aboutImg)){const a=q(".ab .wr img");if(a){a.src=img(S.aboutImg);a.removeAttribute("width");a.removeAttribute("height");a.alt="About Geoveld"}}
if((S.aboutText||"").trim()){const box=q("#about .ab").lastElementChild,link=box.querySelector(".also"),ps=[...box.querySelectorAll(":scope > p")];ps.forEach(p=>p.remove());link.insertAdjacentHTML("beforebegin",S.aboutText.split(/\n\s*\n/).map((t,i)=>`<p class="rv"${i?' style="margin-top:16px"':""}>${e(t.trim())}</p>`).join(""))}
const sv=X.services;if(sv&&sv.length){qa("#services .row").forEach(r=>r.remove());
q("#stmt").insertAdjacentHTML("afterend",sv.map((s,i)=>`<a class="row rv" href="#contact"><span class="n">${num(i)}</span><h3>${e(s.t)}</h3><p>${e(s.d)}</p>${img(s.img)?`<img src="${img(s.img)}" alt="">`:""}<i class="ar">↗</i></a>`).join(""));
const mt=q(".mt");if(mt){const one=sv.map(s=>`<span>${e(s.t)}</span>`).join("");mt.innerHTML=one.repeat(Math.max(1,Math.ceil(6/sv.length))*2)}}
const ap=X.approach;if(ap&&ap.length)q(".st").innerHTML=ap.map((a,i)=>`<div class="stp"><i class="bar"></i><i class="dot"></i><div class="no">${num(i)}</div><h3>${e(a.t)}</h3><p>${e(a.d)}</p></div>`).join("");
const pj=X.projects;if(pj&&pj.length)q(".pg").innerHTML=pj.map((p,i)=>`<figure class="p${i%4+1}"><div class="wr cl"><div class="im">${img(p.img)?`<img src="${img(p.img)}" alt="${e(p.t)}" loading="lazy">`:`<div class="noimg">Image coming soon</div>`}</div></div><figcaption><span>Plate ${num(i)}</span><b>${link(p.u)?`<a href="${link(p.u)}" target="_blank" rel="noopener noreferrer">${e(p.t)} ↗</a>`:e(p.t)}</b>${p.sample?"<em>Sample</em>":""}</figcaption></figure>`).join("")}
})();
