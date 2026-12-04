// Hafalan: kartu dan kuis
const hs=$('#hdeck'),hg=$('#hgrid');
let hd,hide=false,H;
hs.innerHTML=DECKS.map((d,i)=>`<option value="${i}">${d.nama}</option>`).join('');
const norm=s=>s.toLowerCase().replace(/[\s%]/g,'').replace(',','.');
function hbtn(){$('#hhide').textContent=hide?'Buka semua jawaban':'Tutup jawaban'}
function hshow(){
  hd=DECKS[hs.value];
  $('#hnote').textContent=hd.tip||'';
  hg.innerHTML=hd.items.map(([q,a])=>`<button class="card"><span>${q}</span><b>${a}</b></button>`).join('');
  hg.classList.toggle('hide',hide);hbtn();
  $('#hquizbtn').hidden=hd.quiz===false;
  hmode(false);
}
function hmode(quiz){
  $('#hview').hidden=quiz;$('#hquiz').hidden=!quiz;
  if(quiz){H={sc:0,tot:0,st:0,wr:new Set(),i:-1};$('#hfb').textContent='';$('#hfb').className='fb';$('#hwr').textContent='';hstat();hnext()}
}
function hstat(){$('#hsc').textContent=H.sc;$('#htot').textContent=H.tot;$('#hst').textContent=H.st}
function hnext(){
  const n=hd.items.length,w=[...H.wr];let i;
  do{i=w.length&&Math.random()<.4?w[Math.floor(Math.random()*w.length)]:Math.floor(Math.random()*n)}while(i===H.i&&n>1);
  H.i=i;$('#hq').textContent=hd.items[i][0]+(hd.nosfx?'':' = ?');
  $('#hin').value='';$('#hin').focus();
}
function hcheck(){
  const v=norm($('#hin').value);if(!v)return;
  const[q,a]=hd.items[H.i],A=norm(a),fb=$('#hfb');H.tot++;
  const ok=v===A||(isFinite(v)&&isFinite(A)&&Math.abs(v-A)<.011);
  if(ok){H.sc++;H.st++;H.wr.delete(H.i);fb.textContent=`Benar! ${q} → ${a}`;fb.className='fb ok'}
  else{H.st=0;H.wr.add(H.i);fb.textContent=`Belum tepat. ${q} → ${a}`;fb.className='fb no'}
  $('#hwr').textContent=H.wr.size?'Perlu diulang: '+[...H.wr].map(i=>hd.items[i].join(' → ')).join(', '):'';
  hstat();hnext();
}
hg.addEventListener('click',e=>{const c=e.target.closest('.card');if(c)c.classList.toggle('show')});
$('#hhide').onclick=()=>{hide=hg.classList.toggle('hide');hg.querySelectorAll('.show').forEach(x=>x.classList.remove('show'));hbtn()};
hs.onchange=hshow;
$('#hquizbtn').onclick=()=>hmode(true);
$('#hback').onclick=()=>hmode(false);
$('#hchk').onclick=hcheck;
$('#hin').addEventListener('keydown',e=>{if(e.key==='Enter')hcheck()});
hshow();
