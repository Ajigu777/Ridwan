(window.CONTENT_READY||Promise.resolve()).then(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const hd=$("header"),pre=$("#pre"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches,ok=!!(window.gsap&&window.ScrollTrigger)&&!calm;
// The VSN WhatsApp group link is set in the admin (Geoveld, Site settings). It starts with https://chat.whatsapp.com/
const VSN_LINK=((window.DBX&&window.DBX.settings)||{}).vsn||"";
{const b=$("#vsn");if(/^https:\/\/chat\.whatsapp\.com\//.test(VSN_LINK)){b.href=VSN_LINK;b.target="_blank";b.rel="noopener noreferrer"}else{b.setAttribute("aria-disabled","true");b.removeAttribute("href");$("#vsn+small").textContent="Invite link coming soon"}}
$("#mn").onclick=()=>{const o=hd.classList.toggle("open");$("#mn").setAttribute("aria-expanded",o)};
$("nav").onclick=e=>{if(e.target.closest("a")){hd.classList.remove("open");$("#mn").setAttribute("aria-expanded",false)}};
let ly=0;addEventListener("scroll",()=>{const y=scrollY;hd.classList.toggle("on",y>30);hd.classList.toggle("hide",y>ly&&y>260&&!hd.classList.contains("open"));ly=y},{passive:true});
// Service image preview that follows the cursor (desktop only)
const pk=$("#pk");if(matchMedia("(hover:hover) and (pointer:fine)").matches)$$(".row").forEach(r=>{const m=$("img",r);if(!m)return;r.onmouseenter=()=>{pk.src=m.src;pk.classList.add("on")};r.onmouseleave=()=>pk.classList.remove("on");r.onmousemove=e=>{pk.style.transform=`translate(${e.clientX+28}px,${e.clientY-110}px)`}});
if(!ok){pre.remove()}else{
gsap.registerPlugin(ScrollTrigger);let L;
if(window.Lenis){L=new Lenis();L.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>L.raf(t*1000));gsap.ticker.lagSmoothing(0)}
$$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const t=$(a.getAttribute("href"));if(t&&L){e.preventDefault();L.scrollTo(t,{offset:-70})}}));
const intro=()=>gsap.timeline().from(".hero .lb",{opacity:0,y:20,duration:.8}).from(".hero h1 i",{yPercent:115,stagger:.08,duration:1.1,ease:"power4.out"},"-=.5").from(".hero .sub,.hero .acts",{opacity:0,y:24,stagger:.12,duration:.9},"-=.6").from(".hb",{opacity:0,duration:1},"-=.5");
gsap.from(".hw img",{opacity:0,scale:1.18,duration:2.4,ease:"power3.out",delay:.6});
let seen;try{seen=sessionStorage.getItem("g");sessionStorage.setItem("g",1)}catch(e){}
if(seen){pre.remove();intro()}else{const n={v:0};gsap.fromTo("#bar",{scaleX:0},{scaleX:1,duration:1.3,ease:"power2.inOut"});gsap.to(n,{v:100,duration:1.3,ease:"power2.inOut",onUpdate:()=>$("#cnt").textContent=String(Math.round(n.v)).padStart(2,"0"),onComplete:()=>gsap.to(pre,{yPercent:-100,duration:.9,ease:"power4.inOut",onComplete:()=>{pre.remove();intro()}})})}
gsap.to(".hw",{yPercent:10,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
if(window.SplitType){const s=new SplitType("#stmt",{types:"words"});gsap.fromTo(s.words,{opacity:.18},{opacity:1,stagger:.06,ease:"none",scrollTrigger:{trigger:"#stmt",start:"top 80%",end:"bottom 55%",scrub:true}})}
$$(".rv").forEach(e=>gsap.from(e,{opacity:0,y:36,duration:.9,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 90%"}}));
$$(".cl").forEach(e=>{gsap.from(e,{clipPath:"inset(0 0 100% 0)",duration:1.3,ease:"power4.inOut",scrollTrigger:{trigger:e,start:"top 85%"}});gsap.fromTo($(".im",e),{scale:1.3},{scale:1,ease:"none",scrollTrigger:{trigger:e,start:"top bottom",end:"bottom top",scrub:true}})});
$$(".stp").forEach((e,i)=>{gsap.from($(".bar",e),{scaleX:0,transformOrigin:"left",duration:1.2,delay:i*.12,ease:"power3.inOut",scrollTrigger:{trigger:e,start:"top 88%"}});gsap.from($(".dot",e),{scale:0,duration:.5,delay:i*.12,scrollTrigger:{trigger:e,start:"top 88%"}})});
gsap.from(".fg>div",{opacity:0,y:30,stagger:.1,duration:.8,ease:"power3.out",scrollTrigger:{trigger:".fg",start:"top 90%"}});gsap.from(".big",{yPercent:45,opacity:0,duration:1.4,ease:"power3.out",scrollTrigger:{trigger:"footer",start:"top 85%"}})}

// Contact and social links come from the admin (Site settings). Empty ones show as inactive icons.
// Email: an address. WhatsApp: a number with country code, or a https:// link. Others: https:// links.
const XS=(window.DBX&&window.DBX.settings)||{};
const SOCIAL={email:XS.email||"",whatsapp:XS.phone||"",instagram:XS.instagram||"",pinterest:XS.pinterest||"",x:XS.x||"",linkedin:XS.linkedin||"",facebook:XS.facebook||""};
const ICONS=[["email","Email","fa-solid fa-envelope"],["whatsapp","WhatsApp","fa-brands fa-whatsapp"],["instagram","Instagram","fa-brands fa-instagram"],["pinterest","Pinterest","fa-brands fa-pinterest-p"],["x","X","fa-brands fa-x-twitter"],["linkedin","LinkedIn","fa-brands fa-linkedin-in"],["facebook","Facebook","fa-brands fa-facebook-f"]];
function socialHref(k,v){v=(v||"").trim();if(!v)return"";if(k=="email")return/^[^\s@]+@[^\s@]+$/.test(v)?"mailto:"+v:"";if(k=="whatsapp"){if(/^https:\/\//.test(v))return v;const d=v.replace(/\D/g,"");return d.length>=7?"https://wa.me/"+d:""}return/^https:\/\/\S+$/.test(v)?v:""}
$$(".soc").forEach(w=>{w.innerHTML=ICONS.map(([k,l,c])=>{const h=socialHref(k,SOCIAL[k]);return h?`<a class="ic" href="${h}" target="_blank" rel="noopener noreferrer" aria-label="${l}" title="${l}"><i class="${c}"></i></a>`:`<span class="ic" role="img" aria-label="${l}" aria-disabled="true" title="${l} (link to be added)"><i class="${c}"></i></span>`}).join("")});
$$("[data-s]").forEach(s=>{const k=s.dataset.s,h=socialHref(k,SOCIAL[k]);if(!h)return;const a=document.createElement("a");a.href=h;a.target="_blank";a.rel="noopener noreferrer";a.textContent=SOCIAL[k];s.replaceChildren(a)});
});
