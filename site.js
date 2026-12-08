const tabs=Array.from(document.querySelectorAll('[role="tab"]'));
function selectTab(index){
  tabs.forEach((tab,i)=>{
    const selected=i===index;
    tab.setAttribute('aria-selected',String(selected));
    tab.tabIndex=selected?0:-1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden=!selected;
  });
}
tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>selectTab(i));
  tab.addEventListener('keydown',event=>{
    const n=tabs.length;
    const indices={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1};
    if(!(event.key in indices))return;
    event.preventDefault();
    selectTab(indices[event.key]);tabs[indices[event.key]].focus();
  });
});
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
function menuState(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Закрити меню':'Відкрити меню');}
menu.addEventListener('click',()=>menuState(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!e.target.closest('.menu')&&(!e.target.closest('#nav')||e.target.closest('#nav a')))menuState(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menuState(false);menu.focus()}});
const links=Array.from(nav.querySelectorAll('a'));
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))});
  },{rootMargin:'-8% 0px -50% 0px'});
  document.querySelectorAll('main section[id],main[id]').forEach(s=>observer.observe(s));
}
