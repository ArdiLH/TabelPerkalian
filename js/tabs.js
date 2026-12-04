// Tab
const tabs=document.querySelectorAll('nav button'),secs=document.querySelectorAll('main > section');
tabs.forEach(b=>b.onclick=()=>{
  tabs.forEach(x=>x.setAttribute('aria-selected',x===b));
  secs.forEach(s=>s.hidden=s.id!==b.dataset.t);
  if(b.dataset.t==='t2')$('#in').focus();
});
