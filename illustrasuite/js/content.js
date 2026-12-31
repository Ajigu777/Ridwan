// Loads PUBLISHED content from Supabase (read-only, public values only).
// If Supabase is not set up or anything fails, the built-in content stays on the page.
(function(){
const C=window.SITE_CONFIG||{},SITE="illustrasuite",root=document.documentElement,K=C.SUPABASE_PUBLISHABLE_KEY||"";
const secret=k=>{if(/^sb_secret_/.test(k))return true;try{return JSON.parse(atob(k.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"))).role==="service_role"}catch(e){return false}};
const ok=/^https:\/\/\S+\.supabase\.co\/?$/.test(C.SUPABASE_URL||"")&&K&&!secret(K)&&window.supabase;
window.DBX={};
window.CONTENT_READY=new Promise(done=>{
if(!ok){done();return}
root.style.visibility="hidden";let over=false,finished=false;
const fin=()=>{root.style.visibility="";if(!finished){finished=true;done()}};
const t=setTimeout(()=>{over=true;fin()},2500);setTimeout(()=>{root.style.visibility=""},4000);
(async()=>{try{
const sb=window.supabase.createClient(C.SUPABASE_URL.replace(/\/$/,""),K,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
const[c,s]=await Promise.all([sb.from("content_items").select("*").eq("site",SITE).eq("status","published").order("sort"),sb.from("site_settings").select("data").eq("site",SITE).maybeSingle()]);
const d={};if(!c.error)(c.data||[]).forEach(r=>(d[r.collection]=d[r.collection]||[]).push({...r.data,id:r.id,sample:r.is_sample}));
if(!s.error&&s.data)d.settings=s.data.data||{};
window.DBX=d;apply(d);if(over)window.dispatchEvent(new Event("site-content-updated"))
}catch(e){console.warn("Content not loaded, using built-in content.",e)}
clearTimeout(t);if(!over)fin()})()});
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const e=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const img=u=>/^https:\/\/[^\s"'<>&]+$/.test(u||"")?u:"",link=u=>/^https:\/\/\S+$/.test(u||"")?e(u):"";
const num=i=>String(i+1).padStart(2,"0");
function seo(S){if(S.seoTitle)document.title=S.seoTitle;if(S.seoDesc){let m=q('meta[name=description]');if(!m){m=document.createElement("meta");m.name="description";document.head.append(m)}m.content=S.seoDesc}}
function apply(X){const S=X.settings||{};seo(S);
const hs=X.hero;if(hs&&hs.length){const hero=q("#hero"),base=(hero.querySelector(".hs img:not([data-i])")||{}).src||"",bar=q("#hbar");
const html=hs.map((s,i)=>{const src=img(s.img)||(i==0&&base?base:"");const im=src?`<img src="${src}" alt="">`:`<img data-i="${Math.max(0,i-1)}" alt="">`;const hl=e(s.h).replace(/\*(.+?)\*/g,"<em>$1</em>"),tag=i?"div":"h1",lk=/^(#[\w-]+|https:\/\/\S+)$/.test(s.bl||"")?e(s.bl):"#portfolio";
return`<div class="hs${i?"":" on"}${s.fit=="whole"?" fit":""}">${im}<div class="hc">${s.t?`<p class="hl">${e(s.t)}</p>`:""}<${tag} class="ht">${hl}</${tag}>${s.d?`<p class="hp">${e(s.d)}</p>`:""}<p>${s.bt?`<a class="btn f" href="${lk}"${lk[0]!="#"?' target="_blank" rel="noopener noreferrer"':""}>${e(s.bt)}</a> `:""}<a class="btn" href="#contact-us">Start a project</a></p></div></div>`}).join("");
hero.querySelectorAll(".hs").forEach(x=>x.remove());bar.parentElement.insertAdjacentHTML("beforebegin",html);
bar.innerHTML=hs.map((_,i)=>`<button aria-label="Slide ${i+1}"><i></i></button>`).join("")}
if(img(S.aboutImg)){const a=q("#about img");if(a){a.src=img(S.aboutImg);a.removeAttribute("width");a.removeAttribute("height");a.alt="About Adegboyega Ridwan"}}
if((S.aboutText||"").trim()){const box=q("#about h2").parentElement,ps=[...box.querySelectorAll(":scope > p")],btn=ps.find(p=>p.querySelector(".btn"));if(btn){ps.filter(p=>p!==btn).forEach(p=>p.remove());btn.insertAdjacentHTML("beforebegin",S.aboutText.split(/\n\s*\n/).map((t,i)=>`<p${i?' style="margin-top:16px"':""}>${e(t.trim())}</p>`).join(""))}}

const cl=X.clients;if(cl&&cl.length){const fig=(c,h)=>`<figure${h?' aria-hidden="true"':""}><div class="has${img(c.img)?"":" mono"}">${img(c.img)?`<img src="${img(c.img)}" alt="${e(c.t)} logo" loading="lazy">`:e(String(c.t||"?").split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase())}</div><figcaption>${e(c.t)}</figcaption></figure>`;
const set=Array.from({length:Math.max(1,Math.ceil(12/cl.length))},()=>cl).flat();q(".br").innerHTML=set.map(c=>fig(c,0)).join("")+set.map(c=>fig(c,1)).join("")}
const ts=X.testimonials;if(ts&&ts.length){const ap=ts.filter(t=>t.ap),sec=q(".swiper").closest("section");
if(!ap.length)sec.remove();else q(".swiper-wrapper").innerHTML=ap.map(t=>`<div class="swiper-slide"><div class="av${img(t.img)?" has":""}">${img(t.img)?`<img src="${img(t.img)}" alt="${e(t.t)}" loading="lazy">`:e(String(t.t||"?")[0].toUpperCase())}</div>${t.sample?'<b class="tag">SAMPLE FOR TESTING, NOT A REAL REVIEW</b>':""}<p>“${e(t.d)}”</p><p class="mute">${[t.t,t.o,t.k].filter(Boolean).map(e).join(" · ")}</p></div>`).join("")}
const fp=qa("footer p.mute").find(x=>/to be added/i.test(x.textContent));const l=[S.email,S.phone].filter(Boolean);if(fp&&l.length)fp.innerHTML=l.map(e).join("<br>")}
})();
