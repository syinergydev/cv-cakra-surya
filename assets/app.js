const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const h=$('header'),onScroll=()=>{h.classList.toggle('solid',scrollY>40);$('#top').style.display=scrollY>600?'block':'none'};addEventListener('scroll',onScroll);onScroll();
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',h.classList.toggle('open'));
$('#top').onclick=()=>scrollTo(0,0);
let t;$$('[data-soc]').forEach(b=>b.onclick=()=>{const o=$('#toast');o.textContent='Informasi akun resmi belum ditemukan.';o.style.display='block';clearTimeout(t);t=setTimeout(()=>o.style.display='none',3000)});
const sl=$$('.slide');if(sl.length){let i=0,timer;const go=n=>{i=(n+sl.length)%sl.length;sl.forEach((s,k)=>s.classList.toggle('on',k==i));$$('[data-s]').forEach(b=>b.classList.toggle('act',b.dataset.s==i));clearInterval(timer);timer=setInterval(()=>go(i+1),5000)};$$('[data-s]').forEach(b=>b.onclick=()=>go(b.dataset.s=='n'?i+1:b.dataset.s=='p'?i-1:+b.dataset.s));go(0)}
const box=$('#box'),pics=$$('.lb img');let c=0;const show=n=>{c=(n+pics.length)%pics.length;box.querySelector('img').src=pics[c].src;box.querySelector('p').textContent=pics[c].alt};
pics.forEach((p,k)=>p.onclick=()=>{show(k);box.showModal()});$$('[data-n]').forEach(b=>b.onclick=()=>+b.dataset.n?show(c+ +b.dataset.n):box.close());
document.documentElement.classList.add('js');const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('see')));$$('.rv').forEach(e=>io.observe(e));
