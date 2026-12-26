import { $ } from './utils.js';
// Tab
const tabs=[...document.querySelectorAll('nav button')];
tabs.forEach(b=>b.onclick=()=>{
  tabs.forEach(x=>{x.setAttribute('aria-selected',x===b);$('#'+x.dataset.t).hidden=x!==b});
  if(b.dataset.t==='t2')$('#in').focus();
  b.scrollIntoView({inline:'center',block:'nearest'});
});
