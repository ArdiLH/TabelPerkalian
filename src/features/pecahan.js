import { $ } from './utils.js';
// Pecahan langkah demi langkah
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fr=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const mx=F=>F.w?`${F.w} ${fr(F.n,F.d)}`:fr(F.n,F.d);
const dc=x=>String(+x.toFixed(4)).replace('.',',');
const PSYM={'+':'+','-':'−','*':'×','/':'÷'};
let pop='/';

function prun(){
  const out=$('#pout');
  const rd=k=>{
    const v=[$('#w'+k).value.trim()||'0',$('#n'+k).value.trim(),$('#d'+k).value.trim()];
    return v.every(s=>/^\d+$/.test(s))?{w:+v[0],n:+v[1],d:+v[2]}:null;
  };
  const A=rd(1),B=pop==='s'?{w:0,n:1,d:1}:rd(2);
  if(!A||!B){out.innerHTML='<p class="err">Isi pembilang dan penyebut dengan bilangan bulat 0 atau lebih. Kotak "utuh" boleh kosong.</p>';return}
  if(!A.d||!B.d){out.innerHTML='<p class="err">Penyebut tidak boleh 0.</p>';return}
  const st=[];
  const imp=F=>{
    if(!F.w)return[F.n,F.d];
    const n=F.w*F.d+F.n;
    st.push(`Ubah campuran ${mx(F)} menjadi pecahan biasa: (${F.w} × ${F.d} + ${F.n}) ÷ ${F.d} = ${fr(n,F.d)}.`);
    return[n,F.d];
  };
  const[a,b]=imp(A),[c,d]=imp(B);
  if(pop==='/'&&c===0){out.innerHTML='<p class="err">Tidak bisa membagi dengan 0.</p>';return}
  let n,m;
  if(pop==='+'||pop==='-'){
    const L=b/gcd(b,d)*d,kata=pop==='+'?'Jumlahkan':'Kurangkan';
    if(b===d)st.push(`Penyebut sama (${b}), jadi cukup ${kata.toLowerCase()} pembilangnya.`);
    else{
      st.push(`Penyebut berbeda, samakan dulu. KPK dari ${b} dan ${d} adalah ${L}.`);
      st.push(`${fr(a,b)} = ${fr(a+' × '+L/b,b+' × '+L/b)} = ${fr(a*L/b,L)}, dan ${fr(c,d)} = ${fr(c+' × '+L/d,d+' × '+L/d)} = ${fr(c*L/d,L)}.`);
    }
    const x=a*L/b,y=c*L/d;n=pop==='+'?x+y:x-y;m=L;
    st.push(`${kata} pembilang: ${x} ${PSYM[pop]} ${y} = ${n}. Hasil sementara ${n<0?'−':''}${fr(Math.abs(n),m)}.`);
  }else if(pop==='*'){
    n=a*c;m=b*d;
    st.push(`Kali lurus. Pembilang: ${a} × ${c} = ${n}. Penyebut: ${b} × ${d} = ${m}. Hasil ${fr(n,m)}.`);
  }else if(pop==='/'){
    st.push(`Bagi sama dengan kali kebalikan. Balik pecahan kedua: ${fr(c,d)} menjadi ${fr(d,c)}, lalu tanda ÷ diganti ×.`);
    n=a*d;m=b*c;
    st.push(`${fr(a,b)} × ${fr(d,c)} = ${fr(a+' × '+d,b+' × '+c)} = ${fr(n,m)}.`);
  }else{n=a;m=b;st.push(`Pecahan yang akan disederhanakan: ${fr(n,m)}.`)}
  const neg=n<0,an=Math.abs(n),g=gcd(an,m),sn=an/g,sm=m/g,sg=neg?'−':'';
  st.push(g>1?`Sederhanakan: FPB dari ${an} dan ${m} adalah ${g}. ${an} ÷ ${g} = ${sn} dan ${m} ÷ ${g} = ${sm}, jadi ${sg}${fr(sn,sm)}.`:`FPB dari ${an} dan ${m} adalah ${g}, jadi sudah paling sederhana.`);
  let res=fr(sn,sm);
  if(!sn)res='0';
  else if(sm===1){res=''+sn;st.push(`Penyebut 1, jadi hasilnya bilangan bulat ${res}.`)}
  else if(sn>sm){const w=Math.floor(sn/sm),r=sn%sm;res=`${w} ${fr(r,sm)}`;st.push(`Ubah ke campuran: ${sn} ÷ ${sm} = ${w} sisa ${r}, jadi ${res}.`)}
  st.push(`Dalam desimal ≈ ${dc(n/m)} dan dalam persen ≈ ${dc(n/m*100)}%.`);
  st.push(`Jawaban akhir: ${sg}${res}`);
  const soal=pop==='s'?mx(A):`${mx(A)} ${PSYM[pop]} ${mx(B)}`;
  out.innerHTML=`<div class="res">${soal} = ${sg}${res}</div><ol class="steps">${st.map((s,i)=>`<li${i===st.length-1?' class="last"':''}>${s}</li>`).join('')}</ol>`;
}

document.querySelectorAll('#pops button').forEach(b=>b.onclick=()=>{
  pop=b.dataset.o;
  document.querySelectorAll('#pops button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $('#g2').hidden=$('#psym').hidden=pop==='s';
  if(pop!=='s')$('#psym').textContent=PSYM[pop];
  prun();
});
['w1','n1','d1','w2','n2','d2'].forEach(id=>$('#'+id).addEventListener('input',prun));
$('#prnd').onclick=()=>{
  const r=n=>Math.floor(Math.random()*n)+1;
  ['1','2'].forEach(k=>{
    const d=r(9)+1;
    $('#w'+k).value=Math.random()<.25?r(3):'';
    $('#d'+k).value=d;$('#n'+k).value=r(d-1);
  });
  prun();
};
prun();
