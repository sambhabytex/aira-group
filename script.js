
const root=document.documentElement;
const saved=localStorage.getItem('aira-theme');
if(saved) root.dataset.theme=saved;
const themeBtn=document.querySelector('[data-theme-toggle]');
if(themeBtn){
  themeBtn.addEventListener('click',()=>{
    const next=root.dataset.theme==='light'?'dark':'light';
    root.dataset.theme=next;localStorage.setItem('aira-theme',next);
  });
}
const menu=document.querySelector('[data-menu]');
const mobile=document.querySelector('.mobile-nav');
if(menu&&mobile) menu.addEventListener('click',()=>mobile.classList.toggle('open'));

if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.body.classList.add('reduced');

const observer=new IntersectionObserver(entries=>{
 entries.forEach(e=>{
   if(e.isIntersecting){
     e.target.classList.add('in-view');
     if(e.target.dataset.count && !e.target.dataset.done){
       e.target.dataset.done='1';
       const target=Number(e.target.dataset.count), suffix=e.target.dataset.suffix||'';
       let start=0; const duration=900; const t0=performance.now();
       const tick=t=>{
         const p=Math.min(1,(t-t0)/duration); start=Math.round(target*(1-Math.pow(1-p,3)));
         e.target.textContent=start+suffix; if(p<1) requestAnimationFrame(tick);
       }; requestAnimationFrame(tick);
     }
   }
 });
},{threshold:.2});
document.querySelectorAll('[data-reveal],[data-count]').forEach(el=>observer.observe(el));
\nconst financeSlides=[...document.querySelectorAll(".finance-slide")],financeDots=[...document.querySelectorAll(".carousel-dots button")];if(financeSlides.length){let n=0,t;const show=i=>{n=(i+financeSlides.length)%financeSlides.length;financeSlides.forEach((s,j)=>s.classList.toggle("active",j===n));financeDots.forEach((d,j)=>d.classList.toggle("active",j===n));};financeDots.forEach((d,i)=>d.onclick=()=>{show(i);clearInterval(t);t=setInterval(()=>show(n+1),6000)});if(!document.body.classList.contains("reduced"))t=setInterval(()=>show(n+1),6000);}\n