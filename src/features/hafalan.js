import { $ } from './utils.js';
import { DECKS } from './data.js';
// Hafalan: daftar tabel (accordion) + kuis per tabel
const acc=$('#hlist'),QS=[];
const norm=s=>String(s).toLowerCase().replace(/[\s%…≈]/g,'').replace(',','.');
const el=(i,s)=>acc.children[i].querySelector(s);
const ql=(d,r,j)=>d.q?d.q(d.rows[r],j):`${d.rows[r][0]} → ${d.cols[j]}`;
acc.innerHTML=DECKS.map((d,i)=>`<details class="acc" data-i="${i}" data-lv="${d.lv}"><summary><i class="no">${i+1}</i><span>${d.nama}</span><b class="lv ${d.lv}">${d.lv=='wajib'?'Wajib':'Penting'}</b><i class="pl" aria-hidden="true"></i></summary><div class="accb">${d.tip?`<p class="note" style="margin:0 0 10px">${d.tip}</p>`:''}
<div class="tv"><div class="row"><button class="btn" data-a="hide">Tutup jawaban</button>${d.quiz===false?'':'<button class="btn alt" data-a="quiz">Mulai kuis</button>'}</div>
<div class="tw"><table class="ht"><thead><tr>${d.cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${d.rows.map(r=>`<tr>${r.map((c,j)=>j?`<td class="a" tabindex="0">${c}</td>`:`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>
<div class="qz" hidden><div class="row"><button class="btn alt" data-a="back">Kembali ke tabel</button></div><div class="q hq qq"></div>
<div class="ans"><input type="text" class="qi" autocomplete="off" aria-label="Jawaban"><button class="btn" data-a="chk">Cek</button></div><div class="fb qfb" aria-live="polite"></div>
<div class="stats"><span>Benar <b class="sc">0</b></span><span>Soal <b class="tt">0</b></span><span>Beruntun <b class="st">0</b></span></div><div class="wrong qwr"></div></div></div></details>`).join('');

function qstat(i){const S=QS[i];el(i,'.sc').textContent=S.sc;el(i,'.tt').textContent=S.tot;el(i,'.st').textContent=S.st}
function qmode(i,on){
  el(i,'.tv').hidden=on;el(i,'.qz').hidden=!on;
  if(on){QS[i]={sc:0,tot:0,st:0,wr:new Set(),k:''};el(i,'.qfb').textContent='';el(i,'.qfb').className='fb qfb';el(i,'.qwr').textContent='';qstat(i);qnext(i)}
}
function qnext(i){
  const d=DECKS[i],S=QS[i],w=[...S.wr],ec=d.qc||d.cols.map((_,j)=>j).slice(1);let k;
  do{k=w.length&&Math.random()<.4?w[Math.floor(Math.random()*w.length)]:Math.floor(Math.random()*d.rows.length)+':'+ec[Math.floor(Math.random()*ec.length)]}while(k===S.k&&d.rows.length>1);
  S.k=k;const[r,j]=k.split(':').map(Number);
  el(i,'.qq').textContent=ql(d,r,j)+' = ?';
  const inp=el(i,'.qi');inp.value='';inp.focus();
}
function qcheck(i){
  const d=DECKS[i],S=QS[i],v=norm(el(i,'.qi').value);if(!v)return;
  const[r,j]=S.k.split(':').map(Number),a=d.rows[r][j],A=norm(a),fb=el(i,'.qfb');S.tot++;
  const ok=v===A||(isFinite(v)&&isFinite(A)&&Math.abs(v-A)<=.0036);
  if(ok){S.sc++;S.st++;S.wr.delete(S.k);fb.textContent=`Benar! ${ql(d,r,j)} = ${a}`;fb.className='fb qfb ok'}
  else{S.st=0;S.wr.add(S.k);fb.textContent=`Belum tepat. ${ql(d,r,j)} = ${a}`;fb.className='fb qfb no'}
  el(i,'.qwr').textContent=S.wr.size?'Perlu diulang: '+[...S.wr].map(k=>{const[r,j]=k.split(':').map(Number);return`${ql(d,r,j)} = ${d.rows[r][j]}`}).join('; '):'';
  qstat(i);qnext(i);
}
acc.addEventListener('click',e=>{
  const det=e.target.closest('details');if(!det)return;
  const i=+det.dataset.i,b=e.target.closest('[data-a]');
  if(b){
    const a=b.dataset.a;
    if(a==='hide'){const t=det.querySelector('.ht'),h=t.classList.toggle('hide');t.querySelectorAll('.show').forEach(x=>x.classList.remove('show'));b.textContent=h?'Buka semua jawaban':'Tutup jawaban'}
    else if(a==='quiz')qmode(i,true);
    else if(a==='back')qmode(i,false);
    else if(a==='chk')qcheck(i);
    return;
  }
  const td=e.target.closest('td.a');if(td)td.classList.toggle('show');
});
acc.addEventListener('keydown',e=>{
  const det=e.target.closest('details');if(!det)return;
  if(e.target.classList.contains('qi')&&e.key==='Enter')qcheck(+det.dataset.i);
  else if(e.target.matches('td.a')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.target.classList.toggle('show')}
});

// Filter wajib / penting
document.querySelectorAll('#hflt button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#hflt button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  [...acc.children].forEach(d=>d.hidden=b.dataset.l!=='semua'&&d.dataset.lv!==b.dataset.l);
});
