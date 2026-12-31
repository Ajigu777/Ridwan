(window.CONTENT_READY||Promise.resolve()).then(()=>{
// Edit services here; add real project titles, clients and images in makeProjects.
let S=[["Brand Identity", "Logos, visual systems and brand applications."], ["Social Media & Promotional Design", "Social media graphics, flyers, digital ads and campaign visuals.", "Scroll-stopping campaign visuals."], ["Entertainment & Key Art", "Movie posters, key art and entertainment graphics."], ["Publication Design", "Book covers and editorial layouts."], ["Profile Branding & Banners", "LinkedIn banners, featured posts and profile optimization visuals."], ["Website Design", "Landing pages and websites designed to present your brand clearly."]];
const $=s=>document.querySelector(s),hd=$("header"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;

let IMG=["assets/images/brand-identity.webp", "assets/images/campaign-design.webp", "assets/images/key-art.webp", "assets/images/publication-design.webp", "assets/images/digital-social.webp", "assets/images/website-design-placeholder.svg"],ALT=["stationery set", "three framed posters", "figure before a glowing doorway", "open book and hardcover", "phone with social tiles", "website screenshot placeholder"];
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const metric=(v,f)=>/^\d+$/.test(String(v==null?"":v))?String(v):String(f);
const safeU=u=>/^https:\/\/[^\s"'<>&]+$/.test(u||"")?u:"",safeL=u=>/^https:\/\/\S+$/.test(u||"")?esc(u):"";
// Content from the admin (Supabase). If it is empty, the built-in content below is used.
const X=window.DBX||{},XS=X.settings||{},LIVE=!!(X.services&&X.services.length);
if(LIVE){S=X.services.map(s=>[esc(s.t),esc(s.d),esc(s.x)]);IMG=X.services.map((s,i)=>safeU(s.img)||IMG[i]||IMG[IMG.length-1]);ALT=X.services.map(s=>esc(s.t))}
const P=(X.projects&&X.projects.length)?X.projects.map(p=>({t:esc(p.t),c:esc(p.c),cl:esc(p.cl),u:safeL(p.u),d:esc(p.d),img:safeU(p.img),gal:(p.gal||[]).map(safeU).filter(Boolean),sample:p.sample,ci:Math.max(0,S.findIndex(s=>s[0]===esc(p.c)))})):null;
const pimg=p=>p.img||IMG[p.ci]||IMG[0],isWeb=i=>/website/i.test(S[i][0]);
const pcard=(p,i)=>`<a class="pj" data-c="${p.ci}" ${p.u?`href="${p.u}" target="_blank" rel="noopener noreferrer"`:`href="#project-${i+1}"`}><div class="wrap"><div class="ph"><img src="${pimg(p)}" alt="${p.t}" loading="lazy"></div></div><h3>${p.t}</h3><p>${p.c}${p.cl?" · "+p.cl:""}${p.sample?" · Sample":""}${p.u?" · Visit website ↗":""}</p></a>`;

if(!P)(function makeProjects(){S.forEach((s,i)=>{const b=document.createElement("button");b.className="pj";b.innerHTML=`<div class="wrap"><div class="ph"><img src="${IMG[i]}" alt="Sample image: ${ALT[i]}" loading="lazy"></div></div><h3>Project title</h3><p>${s[0]} · Client / brand</p>`;
b.onclick=()=>location.hash="project-"+(i+1);if(i<5)$("#pj").append(b)})})();
const V=document.createElement("div");$("main").after(V);
$("#sv").innerHTML=S.map((s,i)=>`<a class="row sv" href="#service-${i+1}"><span class="num">0${i+1}</span><div><h3>${s[0]}</h3>${s[2]?`<p class="slg">${s[2]}</p>`:""}<p>${s[1]}</p></div><img src="${IMG[i]}" alt=""><span class="btn">View service →</span></a>`).join("");
// Add more image links to any list to grow that service’s gallery
let W=IMG.map(x=>[x]);if(LIVE)W=X.services.map((s,i)=>{const g=(s.gal||[]).map(safeU).filter(Boolean);return g.length?g:[IMG[i]]});
// Website projects: add title, short description, live link (u) and screenshot (img)
let WEB=[1,2,3].map(n=>({t:"Website project "+n,d:"Landing page design",u:"",img:IMG[5]}));if(P)WEB=P.filter(p=>/website/i.test(p.c)||p.u).map(p=>({t:p.t,d:p.d||p.c,u:p.u,img:pimg(p)}));
const webCard=w=>`<a class="pj" data-c="5" ${w.u?`href="${w.u}" target="_blank" rel="noopener noreferrer"`:'aria-disabled="true"'}><div class="wrap"><div class="ph"><img src="${w.img}" alt="${w.t} screenshot" loading="lazy"></div></div><h3>${w.t}</h3><p>Website Design · ${w.u?"Visit website ↗":"Link to be added"}</p></a>`;
if(P){$("#pj").innerHTML=P.slice(0,6).map((p,i)=>pcard(p,i)).join("");const nt=$("#work p");if(nt)nt.remove()}else $("#pj").insertAdjacentHTML("beforeend",WEB.slice(0,1).map(webCard).join(""));
const webGrid=()=>`<h3 style="margin:48px 0 8px">Websites I’ve designed</h3><p class="mute" style="margin-bottom:20px">Tap a project to visit the live website. Placeholders until real links are added.</p><div class="wg">${WEB.map(w=>`<a class="wc" ${w.u?`href="${w.u}" target="_blank" rel="noopener noreferrer"`:'aria-disabled="true"'}><div class="wi"><img src="${w.img}" alt="${w.t} screenshot"></div><h3>${w.t}</h3><p>${w.d}</p><span class="btn">${w.u?"Visit website ↗":"Link to be added"}</span></a>`).join("")}</div>`;
let D=["Logo design|Colour and type system|Brand guidelines|Stationery", "Social media graphics|Flyers|Digital ads|Campaign visuals", "Movie posters|Key art|Title treatments|Promotional graphics", "Book covers|Editorial layouts|Magazines|Brochures", "LinkedIn banners|Featured posts|Profile optimization visuals", "Landing page designs|Website mockups|Responsive layouts"];
if(LIVE)D=X.services.map(s=>(s.inc||"").split(",").map(t=>t.trim()).filter(Boolean).join("|"));
const Z=document.createElement("dialog");Z.className="zoom";document.body.append(Z);Z.onclick=()=>Z.close();
const IC={"Email":"fa-solid fa-envelope","Phone / WhatsApp":"fa-brands fa-whatsapp","Instagram":"fa-brands fa-instagram","Pinterest":"fa-brands fa-pinterest-p","X":"fa-brands fa-x-twitter","LinkedIn":"fa-brands fa-linkedin-in","Facebook":"fa-brands fa-facebook-f"};
const SV={"Email":XS.email,"Phone / WhatsApp":XS.phone,"Instagram":XS.instagram,"Pinterest":XS.pinterest,"X":XS.x,"LinkedIn":XS.linkedin,"Facebook":XS.facebook};
const shref=(n,v)=>{v=(v||"").trim();if(!v)return"";if(n=="Email")return/^[^\s@]+@[^\s@]+$/.test(v)?"mailto:"+v:"";if(n=="Phone / WhatsApp"){if(/^https:\/\//.test(v))return v;const d=v.replace(/\D/g,"");return d.length>=7?"https://wa.me/"+d:""}return/^https:\/\/\S+$/.test(v)?v:""};
document.querySelectorAll(".soc").forEach(e=>e.innerHTML=Object.entries(IC).map(([n,c])=>{const h=shref(n,SV[n]);return h?`<a class="ic" href="${esc(h)}" target="_blank" rel="noopener noreferrer" aria-label="${n}" title="${n}"><i class="${c}"></i></a>`:`<span class="ic" role="img" aria-label="${n}" aria-disabled="true" title="${n} (link to be added)"><i class="${c}"></i></span>`}).join(""));
const card=i=>`<a class="pj" data-c="${i}" href="#project-${i+1}"><div class="wrap"><div class="ph"><img src="${IMG[i]}" alt="Sample image: ${ALT[i]}"></div></div><h3>Project title</h3><p>${S[i][0]} · Client / brand</p></a>`;
const page=(h,body)=>`<section class="view"><h2>${h}</h2>${body}</section>`;
function route(){
const h=location.hash.slice(1),m=h.match(/^project-([1-6])$/);let o="";
if(h==="about-me")o=page("The designer behind <em>the visuals.</em>",`<div class="two"><div class="ph ab"><img src="${$("#about img").src}" alt="Sample image: designer’s desk"></div><div>${(XS.aboutText||"I’m Adegboyega Ridwan, a graphic designer and creative professional.\n\nThrough Illustrasuite, I create visual identities, promotional design, entertainment graphics, publications and campaigns. I aim for visuals that are polished, communicate ideas and tell stories.").split(/\n\s*\n/).map((t,i)=>`<p${i?' style="margin-top:16px"':""}>${esc(t.trim())}</p>`).join("")}<p style="margin-top:24px"><a class="btn f" href="#portfolio">View my work</a> <a class="btn" href="#contact-us">Start a project</a></p></div></div>
<div class="stats"><div><b>${metric(XS.aboutYears,6)}+</b>Years of experience</div><div><b>${metric(XS.aboutCountries,4)}</b>Countries worked with</div><div><b>${metric(XS.aboutServices,S.length)}</b>Design services</div></div>
<h3 class="sub">How I work</h3><div class="cards">${(XS.howIWork||"Precision\nCareful alignment, spacing and detail in every file.\n\nStructure\nClear layouts and systems that stay consistent.\n\nProblem-solving\nDesign choices that answer the brief.").split(/\n\s*\n/).map(block=>{const [title,...text]=block.trim().split("\n");return`<div><h3>${esc(title)}</h3><p>${esc(text.join(" "))}</p></div>`}).join("")}</div>
<h3 class="sub">Experience</h3>${(XS.experienceText||"Brands and teams across Nigeria, Ghana, the United States and France, including AfroAnimation, Cani Studio, Negos HUB Academy, Premium Designs and Spaces, and Aberdeen Commercial Ltd.").split(/\n\s*\n/).map(t=>`<p>${esc(t.trim())}</p>`).join("")}
<h3 class="sub">Education</h3>${(XS.educationText||"B.Tech in Surveying and Geoinformatics, Federal University of Technology, Minna.").split(/\n\s*\n/).map(t=>`<p>${esc(t.trim())}</p>`).join("")}
<div class="cta"><h3>Have an idea in mind?</h3><a class="btn f" href="#contact-us">Let’s talk</a> <a class="btn" href="#services">Explore services</a></div>`);
if(h==="portfolio")o=page("All <em>work.</em>",`${P?"":'<p style="margin-bottom:20px">Sample images for testing, not client work.</p>'}<div style="margin-bottom:32px">${["All",...S.map(s=>s[0])].map((n,i)=>`<button class="btn" data-f="${i-1}" aria-pressed="${!i}">${n}</button>`).join("")}</div><div class="gal" id="all">${P?P.map(pcard).join(""):`${S.slice(0,5).map((s,i)=>card(i)).join("")}${WEB.map(webCard).join("")}`}</div>`);
if(h==="contact-us")o=page("Let’s <em>talk.</em>",`<p>Have a project, campaign or idea? Reach me for design work and creative collaborations.</p>${["Email","Phone / WhatsApp","Instagram","Pinterest","X","LinkedIn","Facebook"].map(n=>`<div class="row"><span class="ic"><i class="${IC[n]}"></i></span><div><h3>${n}</h3><p>${shref(n,SV[n])?`<a href="${esc(shref(n,SV[n]))}" target="_blank" rel="noopener noreferrer">${esc(SV[n])}</a>`:"To be added"}</p></div></div>`).join("")}<p style="margin-top:20px">Location: Nigeria</p>`);
const pm=h.match(/^project-(\d+)$/);
if(P&&pm&&+pm[1]>=1&&+pm[1]<=P.length){const i=+pm[1]-1,p=P[i],n=P.length;o=page(p.t,`<p>${p.c}${p.cl?" · "+p.cl:""}${p.sample?" · Sample":""}</p><img src="${pimg(p)}" alt="${p.t}" style="display:block;max-width:100%;max-height:80vh;margin:28px 0">${p.d?`<div class="row"><span></span><div><h3>Overview</h3><p>${p.d}</p></div></div>`:""}${p.gal.length?`<h3 style="margin:36px 0 16px">Gallery</h3><div class="gl">${p.gal.map(u=>`<button><img src="${u}" alt="${p.t}"></button>`).join("")}</div>`:""}${p.u?`<p style="margin:28px 0"><a class="btn f" href="${p.u}" target="_blank" rel="noopener noreferrer">Visit website ↗</a></p>`:""}<p style="margin:28px 0 60px"><a class="btn" href="#project-${(i+n-1)%n+1}">← Previous</a> <a class="btn" href="#project-${(i+1)%n+1}">Next →</a></p>${n>2?`<h3 style="margin-bottom:24px">Related projects</h3><div class="gal">${pcard(P[(i+1)%n],(i+1)%n)}${pcard(P[(i+2)%n],(i+2)%n)}</div>`:""}`)}
if(m&&!P){const i=m[1]-1;o=page("Project <em>title.</em>",`<p>${S[i][0]} · Client / brand · Sample image</p><img src="${IMG[i]}" alt="Sample image: ${ALT[i]}" style="display:block;max-width:100%;max-height:80vh;margin:28px 0">${["Overview","Creative brief","My role","Concept development","Design execution","Selected visuals","Final deliverables","Outcome"].map(t=>`<div class="row"><span></span><div><h3>${t}</h3><p>To be added</p></div></div>`).join("")}<p style="margin:28px 0 60px"><a class="btn" href="#project-${(i+5)%6+1}">← Previous</a> <a class="btn" href="#project-${(i+1)%6+1}">Next →</a></p><h3 style="margin-bottom:24px">Related projects</h3><div class="gal">${card((i+1)%6)}${card((i+2)%6)}</div>`)}
const q=h.match(/^service-(\d+)$/);
if(q&&+q[1]>=1&&+q[1]<=S.length){const i=q[1]-1,n=LIVE?W[i].length:Math.max(6,W[i].length);o=page(S[i][0],`${S[i][2]?`<p class="slg">${S[i][2]}</p>`:""}<p class="lede">${S[i][1]}</p><div class="chip">${(D[i]||"").split("|").filter(Boolean).map(t=>`<span>${esc(t)}</span>`).join("")}</div>${isWeb(i)&&WEB.length?webGrid():`<h3 style="margin:48px 0 8px">Gallery</h3><p class="mute" style="margin-bottom:20px">${LIVE?"Tap an image to enlarge.":"Sample image and empty spaces for testing. Tap an image to enlarge."}</p><div class="gl">${Array.from({length:n},(_,k)=>W[i][k]?`<button><img src="${W[i][k]}" alt="Sample work: ${S[i][0]}"></button>`:`<div>Work image ${k+1}</div>`).join("")}</div>`}<p style="margin:48px 0 20px"><a class="btn f" href="#contact-us">Start a project</a> <a class="btn" href="#about-me">About the designer</a></p><p><a class="btn" href="#service-${(i+S.length-1)%S.length+1}">← Previous service</a> <a class="btn" href="#service-${(i+1)%S.length+1}">Next service →</a></p>`)}
$("main").hidden=!!o;V.innerHTML=o;
if(o)scrollTo(0,0);else if(h)document.getElementById(h)?.scrollIntoView();
setTimeout(()=>window.ScrollTrigger&&ScrollTrigger.refresh(),50)}
V.onclick=e=>{const f=e.target.dataset.f;if(f===undefined)return;V.querySelectorAll("[data-f]").forEach(b=>b.setAttribute("aria-pressed",b===e.target));[...$("#all").children].forEach(c=>c.hidden=f>=0&&c.dataset.c!=f)};
V.addEventListener("click",e=>{const m=e.target.closest(".gl button");if(m){Z.innerHTML=m.innerHTML;Z.showModal()}});
addEventListener("hashchange",route);route();
function menu(o){hd.classList.toggle("open",o);$("#menu").setAttribute("aria-expanded",o)}
$("#menu").onclick=()=>menu(!hd.classList.contains("open"));
$("nav").onclick=e=>{if(e.target.tagName==="A")menu(false)};
addEventListener("scroll",()=>hd.classList.toggle("on",scrollY>30),{passive:true});
function hero(){const H=$("#hero"),L=H.querySelectorAll(".hs"),B=H.querySelectorAll("#hbar button");let n=0,x=0,stop=calm;
H.querySelectorAll("img[data-i]").forEach(m=>m.src=IMG[m.dataset.i]||IMG[0]);
function go(k){n=(k+L.length)%L.length;L.forEach((e,i)=>e.classList.toggle("on",i===n));B.forEach((e,i)=>{e.classList.remove("on");void e.offsetWidth;e.classList.toggle("on",i===n)})}
function pause(v){stop=v;H.classList.toggle("stop",v);if(!v)go(n)}
B.forEach((b,i)=>b.onclick=()=>go(i));$("#hprev").onclick=()=>go(n-1);$("#hnext").onclick=()=>go(n+1);
H.onanimationend=e=>{if(e.animationName==="fill"&&!stop)go(n+1)};
H.ontouchstart=e=>x=e.touches[0].clientX;
H.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)go(n+(d<0?1:-1))};
pause(stop);if(stop)go(0)}
window.addEventListener("site-content-updated",hero);hero();
let seen;try{seen=localStorage.getItem("seen");localStorage.setItem("seen",1)}catch(e){}
if(seen)$("#load").remove();else setTimeout(()=>$("#load").classList.add("x"),1100);
if(window.Swiper)new Swiper(".swiper",{pagination:{el:".pg",clickable:true}});
if(window.gsap&&!calm){
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis){const l=new Lenis({anchors:{offset:-70}});l.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const d=seen?0:1.1;
gsap.utils.toArray("h2:not(dialog h2),.row,.pj,footer.rv").forEach(e=>gsap.from(e,{y:30,opacity:0,duration:.7,scrollTrigger:{trigger:e,start:"top 95%"}}));
gsap.from("#about .ph",{clipPath:"inset(100% 0 0 0)",duration:1,scrollTrigger:{trigger:"#about",start:"top 75%"}});
}
// Soft blurred backdrop behind each work image (uses the image itself), so cards can be equal size without cropping.
function tint(){document.querySelectorAll(".pj .ph,.gl>button,.wi").forEach(el=>{const im=el.querySelector("img");if(im&&el.dataset.t!==im.src){el.style.setProperty("--bg",'url("'+im.src+'")');el.dataset.t=im.src}})}
tint();new MutationObserver(()=>{cancelAnimationFrame(tint.r);tint.r=requestAnimationFrame(tint)}).observe(document.body,{childList:true,subtree:true});
});
