/* Comportements communs à toutes les pages */
const b=document.querySelector('.burger'),m=document.getElementById('menu');
function menu(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');document.body.style.overflow=o?'hidden':''}
b.onclick=()=>menu(!m.classList.contains('open'));
m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const hd=document.querySelector('header.site');
addEventListener('scroll',()=>hd.classList.toggle('scrolled',scrollY>10),{passive:true});
document.getElementById('yr').textContent=new Date().getFullYear();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
