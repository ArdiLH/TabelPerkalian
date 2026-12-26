import { $, rnd } from './utils.js';
// Faktor: habis dibagi, pohon faktor, FPB & KPK
// Gaya tab ini disisipkan dari sini supaya tidak bergantung pada versi style.css.
(()=>{
const st=document.createElement('style');
st.textContent=`
/* ===== Tab Faktor ===== */
nav button{font-size:.85rem}
.seg{display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap}
.seg button{flex:1;font:inherit;font-weight:600;font-size:.9rem;border:2px solid var(--ink);background:var(--card);color:var(--ink);padding:8px 6px;border-radius:10px;cursor:pointer}
.seg button[aria-selected="true"]{background:var(--hi);color:var(--hiInk)}
#f1[hidden],#f2[hidden],#f3[hidden]{display:none}
.h3{font-size:1.05rem;font-weight:800;margin:20px 0 8px}
.rules{list-style:none;margin:0;padding:0}
.rules li{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;padding:9px 10px;border-bottom:1px dashed var(--line)}
.rules li b{min-width:3.6rem}
.rules .tag{font-size:.8rem;font-weight:800;padding:1px 8px;border-radius:999px;border:2px solid var(--line)}
.rules li.yes .tag{background:var(--ok);color:var(--bg);border-color:var(--ok)}
.rules li.no{color:var(--mut)}
.rules .why{flex-basis:100%;font-size:.9rem;color:var(--mut)}
.tree{text-align:center;padding:6px 0}
.tree svg{max-width:none}
.tree line{stroke:var(--mut);stroke-width:2}
.tree circle{fill:var(--card);stroke:var(--ink);stroke-width:2}
.tree .c circle{fill:var(--soft)}
.tree .c:not(.k) circle{stroke-dasharray:4 3}
.tree .p circle{fill:var(--hi);stroke:var(--ink)}
.tree .s circle{stroke:var(--bad);stroke-width:4;stroke-dasharray:none}
.tree text{fill:var(--ink);font-weight:800;text-anchor:middle;dominant-baseline:central;font-family:inherit;pointer-events:none}
.tree .p text{fill:var(--hiInk)}
.tree g[tabindex]{cursor:pointer;outline:none}
.tree g[tabindex]:focus-visible circle{stroke:var(--bad);stroke-width:4}
.choices{background:var(--soft);border-radius:10px;padding:10px 12px;margin:8px 0}
.choices .row{margin:6px 0 0}
.two{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}
.two>div{flex:1 1 200px;min-width:0;text-align:center}
.two .note{margin:0}
table.pt{min-width:0;margin:8px 0}
table.pt td.hl{background:var(--hi);color:var(--hiInk);font-weight:800}
table.pt td.hl2{background:var(--soft);font-weight:800}
table.pt td{cursor:default}
table.pt small{font-weight:600;color:var(--mut)}
`;
document.head.appendChild(st);
})();
(()=>{
const fmt=n=>n.toLocaleString('id-ID');
const pw=(p,e)=>e>1?`${p}<sup>${e}</sup>`:`${p}`;
const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const spf=n=>{for(let i=2;i*i<=n;i++)if(n%i===0)return i;return n};
const fac=n=>{const m=new Map();while(n>1){const p=spf(n);m.set(p,(m.get(p)||0)+1);n/=p}return m};
const pexp=m=>[...m].map(([p,e])=>pw(p,e)).join(' × ');
const flat=m=>[...m].flatMap(([p,e])=>Array(e).fill(p)).join(' × ');
const divs=n=>{const a=[],b=[];for(let i=1;i*i<=n;i++)if(n%i===0){a.push(i);if(i*i!==n)b.unshift(n/i)}return a.concat(b)};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const readN=(id,min,max)=>{const s=$(id).value.trim();if(!/^\d+$/.test(s))return null;const v=+s;return v>=min&&v<=max?v:null};

/* ---------- sub-tab ---------- */
const seg=document.querySelectorAll('#fseg button');
seg.forEach(b=>b.onclick=()=>{
  seg.forEach(x=>x.setAttribute('aria-selected',x===b));
  ['f1','f2','f3'].forEach(id=>$('#'+id).hidden=id!==b.dataset.f);
});

/* ---------- 1. Habis dibagi + latihan bagi ---------- */
function rules(n){
  const s=String(n),L=s.slice(-1),L2=+s.slice(-2),L3=+s.slice(-3);
  const ds=s.split('').map(Number),sum=ds.reduce((x,y)=>x+y,0),rev=[...ds].reverse();
  const o=rev.filter((_,i)=>i%2===0).reduce((x,y)=>x+y,0),e=rev.filter((_,i)=>i%2).reduce((x,y)=>x+y,0);
  const ya=d=>n%d===0?'habis':'tidak habis';
  return [
    [2,`Lihat angka satuan: ${L} itu ${n%2===0?'genap':'ganjil'}.`],
    [3,`Jumlahkan semua digit: ${ds.join(' + ')} = ${sum}. ${sum} ${sum%3===0?'habis':'tidak habis'} dibagi 3.`],
    [4,`Lihat dua angka terakhir: ${L2}. ${L2} ${L2%4===0?'habis':'tidak habis'} dibagi 4.`],
    [5,`Angka satuan harus 0 atau 5. Di sini angka satuannya ${L}.`],
    [6,`Harus habis dibagi 2 dan 3. Dibagi 2: ${ya(2)}. Dibagi 3: ${ya(3)}.`],
    [8,`Lihat tiga angka terakhir: ${L3}. ${L3} ${L3%8===0?'habis':'tidak habis'} dibagi 8.`],
    [9,`Jumlah digit = ${sum}. ${sum} ${sum%9===0?'habis':'tidak habis'} dibagi 9.`],
    [10,`Angka satuan harus 0. Di sini angka satuannya ${L}.`],
    [11,`Jumlah digit posisi ganjil dari kanan = ${o}, posisi genap = ${e}. Selisihnya ${Math.abs(o-e)}, ${Math.abs(o-e)%11===0?'habis':'tidak habis'} dibagi 11.`]
  ].map(([d,why])=>({d,ok:n%d===0,why}));
}
function runDiv(){
  const n=readN('#dn',1,9999999),out=$('#dout');
  if(n===null){out.innerHTML='<p class="err">Isi dengan bilangan bulat 1 sampai 9.999.999.</p>';return}
  const r=rules(n);
  out.innerHTML=`<div class="res">${fmt(n)} habis dibagi: ${r.filter(x=>x.ok).map(x=>x.d).join(', ')||'tidak ada (selain 1 dan dirinya sendiri)'}</div>`+
    `<ul class="rules">${r.map(x=>`<li class="${x.ok?'yes':'no'}"><b>÷ ${x.d}</b> <span class="tag">${x.ok?'habis':'tidak habis'}</span><span class="why">${x.why}${x.ok?` Hasil: ${fmt(n)} ÷ ${x.d} = ${fmt(n/x.d)}.`:''}</span></li>`).join('')}</ul>`;
}
$('#dgo').onclick=runDiv;
$('#dn').addEventListener('keydown',e=>{if(e.key==='Enter')runDiv()});

const dsel=$('#dsel');
dsel.innerHTML='<option value="0">Semua (÷2 sampai ÷10)</option>'+Array.from({length:9},(_,i)=>`<option value="${i+2}">Bagi ${i+2}</option>`).join('');
let D={a:0,b:0,sc:0,tot:0};
function dnext(){const b=+dsel.value||rnd(9)+1,q=rnd(10);D.b=b;D.a=b*q;$('#dq').textContent=`${D.a} ÷ ${b} = ?`;$('#di').value=''}
function dstats(){$('#dsc').textContent=D.sc;$('#dtot').textContent=D.tot}
function dreset(){D.sc=0;D.tot=0;$('#dfb').textContent='';$('#dfb').className='fb';dstats();dnext()}
function dcheck(){
  const v=$('#di').value;if(v==='')return;
  const fb=$('#dfb'),q=D.a/D.b;D.tot++;
  if(+v===q){D.sc++;fb.textContent=`Benar! ${D.a} ÷ ${D.b} = ${q}, karena ${D.b} × ${q} = ${D.a}`;fb.className='fb ok'}
  else{fb.textContent=`Belum tepat. ${D.a} ÷ ${D.b} = ${q}, karena ${D.b} × ${q} = ${D.a}`;fb.className='fb no'}
  dstats();dnext();$('#di').focus();
}
$('#dchk').onclick=dcheck;
$('#di').addEventListener('keydown',e=>{if(e.key==='Enter')dcheck()});
dsel.onchange=dreset;$('#dreset').onclick=dreset;
dreset();runDiv();

/* ---------- pohon faktor (SVG) ---------- */
const NW=58,NH=66;
let nid=0;
const mk=v=>({v,k:null,id:nid++});
function treeSvg(t,inter,selId){
  let lx=0,md=0;const nodes=[];
  (function go(n,d){n.d=d;md=Math.max(md,d);nodes.push(n);
    if(n.k){n.k.forEach(c=>go(c,d+1));n.x=(n.k[0].x+n.k[n.k.length-1].x)/2}else n.x=lx++})(t,0);
  const W=Math.max(lx,1)*NW,H=(md+1)*NH-10;
  let ln='',nd='';
  nodes.forEach(n=>{
    const cx=(n.x+.5)*NW,cy=n.d*NH+28;
    if(n.k)n.k.forEach(c=>{ln+=`<line x1="${cx}" y1="${cy+22}" x2="${(c.x+.5)*NW}" y2="${c.d*NH+28-22}"/>`});
    const p=isPrime(n.v),len=String(n.v).length,fs=len>5?10:len>4?11:len>3?13:16;
    const cls=(p?'p':'c')+(n.k?' k':'')+(n.id===selId?' s':'');
    const act=inter&&!p;
    nd+=`<g class="${cls}"${act?` tabindex="0" role="button" data-id="${n.id}" aria-label="${n.v}, ${n.k?'gabungkan kembali':'pecah'}"`:''} transform="translate(${cx},${cy})"><circle r="22"/><text font-size="${fs}">${n.v}</text></g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Pohon faktor ${t.v}">${ln}${nd}</svg>`;
}
const fullTree=n=>{const t=mk(n);if(!isPrime(n)){const p=spf(n);t.k=[mk(p),fullTree(n/p)]}return t};

/* ---------- 2. Pohon faktor interaktif ---------- */
let T=null,selN=null;
const find=(n,id)=>n.id===id?n:(n.k?n.k.map(c=>find(c,id)).find(Boolean):null);
function startTree(n){nid=0;T=mk(n);selN=null;draw2()}
function draw2(){
  const out=$('#ftree');
  const leaves=[];(function g(n){n.k?n.k.forEach(g):leaves.push(n.v)})(T);
  const done=leaves.every(isPrime);
  let h=`<div class="tw tree">${treeSvg(T,true,selN&&selN.id)}</div>`;
  if(selN){
    const v=selN.v,pairs=[];
    for(let i=2;i*i<=v;i++)if(v%i===0)pairs.push([i,v/i]);
    h+=`<div class="choices"><p class="note">Pecah <b>${v}</b> menjadi dua faktor. Pilih salah satu:</p><div class="row">`+
      pairs.map(([a,b])=>`<button class="btn alt" data-pair="${a}">${a} × ${b}</button>`).join('')+`</div></div>`;
  }
  if(done){
    const m=fac(T.v);
    h+=`<div class="res">${fmt(T.v)} = ${isPrime(T.v)?T.v+' (bilangan prima)':flat(m)+(m.size&&[...m.values()].some(e=>e>1)?' = '+pexp(m):'')}</div>`;
    h+=isPrime(T.v)?`<p class="note">${T.v} adalah bilangan prima, jadi tidak bisa dipecah lagi.</p>`:`<p class="note">Semua ujung pohon sudah prima (kuning). Itulah faktorisasi prima dari ${fmt(T.v)}.</p>`;
  }else if(!selN){
    h+=`<p class="note">Ketuk lingkaran biru putus-putus untuk memecahnya. Kuning = bilangan prima (sudah selesai). Ketuk lingkaran yang sudah terpecah untuk menggabungkannya lagi.</p>`;
  }
  out.innerHTML=h;
}
$('#ftree').addEventListener('click',e=>{
  const g=e.target.closest('g[data-id]'),pb=e.target.closest('button[data-pair]');
  if(pb&&selN){const a=+pb.dataset.pair;selN.k=[mk(a),mk(selN.v/a)];selN=null;draw2();return}
  if(g)toggle(+g.dataset.id);
});
$('#ftree').addEventListener('keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ')return;
  const g=e.target.closest('g[data-id]');if(!g)return;
  e.preventDefault();const id=+g.dataset.id;toggle(id);
  const again=$(`#ftree g[data-id="${id}"]`);if(again)again.focus();
});
function toggle(id){
  const n=find(T,id);if(!n)return;
  if(n.k){n.k=null;selN=null}else selN=(selN&&selN.id===id)?null:n;
  draw2();
}
function readTreeN(){
  const n=readN('#fn',2,9999);
  if(n===null){$('#ftree').innerHTML='<p class="err">Isi dengan bilangan bulat 2 sampai 9.999.</p>';return null}
  return n;
}
$('#fstart').onclick=()=>{const n=readTreeN();if(n)startTree(n)};
$('#fn').addEventListener('keydown',e=>{if(e.key==='Enter')$('#fstart').click()});
$('#frnd').onclick=()=>{const n=[12,18,24,30,36,45,48,60,72,84,90,96,100,120,144,180,210,360,420,504][rnd(20)-1];$('#fn').value=n;startTree(n)};
$('#fauto').onclick=()=>{
  if(!T){const n=readTreeN();if(!n)return;startTree(n)}
  (function fill(n){if(!isPrime(n.v)&&!n.k){const p=spf(n.v);n.k=[mk(p),mk(n.v/p)]}if(n.k)n.k.forEach(fill)})(T);
  selN=null;draw2();
};
startTree(36);

/* ---------- 3. FPB & KPK ---------- */
function run3(){
  const a=readN('#fa',2,9999),b=readN('#fy',2,9999),out=$('#fout');
  if(a===null||b===null){out.innerHTML='<p class="err">Isi kedua kotak dengan bilangan bulat 2 sampai 9.999.</p>';return}
  const A=fac(a),B=fac(b),ps=[...new Set([...A.keys(),...B.keys()])].sort((x,y)=>x-y);
  const g=gcd(a,b),l=a/g*b;
  const common=ps.filter(p=>A.has(p)&&B.has(p));
  const cell=(m,p,hi)=>m.has(p)?`<td${hi?' class="hl"':''}>${pw(p,m.get(p))}</td>`:'<td>–</td>';
  const rows=ps.map(p=>{
    const ea=A.get(p)||0,eb=B.get(p)||0,both=ea>0&&eb>0;
    return `<tr><th>${p}</th>${cell(A,p,both&&ea===Math.min(ea,eb))}${cell(B,p,both&&eb===Math.min(ea,eb))}<td class="${both?'hl':''}">${both?pw(p,Math.min(ea,eb)):'–'}</td><td class="hl2">${pw(p,Math.max(ea,eb))}</td></tr>`;
  }).join('');
  const fpbParts=common.map(p=>pw(p,Math.min(A.get(p),B.get(p)))).join(' × ');
  const kpkParts=ps.map(p=>pw(p,Math.max(A.get(p)||0,B.get(p)||0))).join(' × ');
  const da=divs(a),db=divs(b),dc=da.filter(x=>b%x===0);
  const ma=l/a,mb=l/b;
  const mult=(m,k)=>Array.from({length:k},(_,i)=>fmt(m*(i+1))).join(', ');
  const st=[
    `Buat pohon faktor. ${fmt(a)} = ${flat(A)}. ${fmt(b)} = ${flat(B)}.`,
    `Tulis dengan pangkat. ${fmt(a)} = ${pexp(A)}. ${fmt(b)} = ${pexp(B)}.`,
    common.length?`FPB: ambil faktor prima yang ada di kedua bilangan, pangkat terkecil. ${fpbParts} = ${fmt(g)}.`:`FPB: tidak ada faktor prima yang sama, jadi FPB = 1.`,
    `KPK: ambil semua faktor prima dari kedua bilangan, pangkat terbesar. ${kpkParts} = ${fmt(l)}.`,
    `Cek: FPB × KPK = ${fmt(g)} × ${fmt(l)} = ${fmt(g*l)}, sama dengan ${fmt(a)} × ${fmt(b)} = ${fmt(a*b)}.`
  ];
  out.innerHTML=
    `<div class="res">FPB = ${fmt(g)} &nbsp;|&nbsp; KPK = ${fmt(l)}</div>`+
    `<div class="two"><div><p class="note"><b>${fmt(a)}</b></p><div class="tw tree">${treeSvg(fullTree(a),false)}</div></div>`+
    `<div><p class="note"><b>${fmt(b)}</b></p><div class="tw tree">${treeSvg(fullTree(b),false)}</div></div></div>`+
    `<div class="tw"><table class="pt"><tr><th>Prima</th><th>${fmt(a)}</th><th>${fmt(b)}</th><th>FPB<br><small>terkecil</small></th><th>KPK<br><small>terbesar</small></th></tr>${rows}</table></div>`+
    `<p class="note">Sel kuning pada kolom FPB adalah pangkat terkecil dari faktor yang sama.</p>`+
    `<ol class="steps">${st.map((s,i)=>`<li${i===st.length-1?' class="last"':''}>${s}</li>`).join('')}</ol>`+
    `<h3 class="h3">Cara lain: daftar</h3>`+
    `<p class="note">Faktor ${fmt(a)}: ${da.map(fmt).join(', ')}</p>`+
    `<p class="note">Faktor ${fmt(b)}: ${db.map(fmt).join(', ')}</p>`+
    `<p class="note">Faktor persekutuan: ${dc.map(fmt).join(', ')}. Yang terbesar adalah FPB = <b>${fmt(g)}</b>.</p>`+
    (ma<=12&&mb<=12?`<p class="note">Kelipatan ${fmt(a)}: ${mult(a,ma)}</p><p class="note">Kelipatan ${fmt(b)}: ${mult(b,mb)}</p><p class="note">Kelipatan persekutuan terkecil adalah KPK = <b>${fmt(l)}</b>.</p>`:`<p class="note">Daftar kelipatan terlalu panjang untuk ditampilkan. Gunakan pohon faktor di atas.</p>`);
}
$('#fgo').onclick=run3;
['#fa','#fy'].forEach(s=>$(s).addEventListener('keydown',e=>{if(e.key==='Enter')run3()}));
run3();
})();
