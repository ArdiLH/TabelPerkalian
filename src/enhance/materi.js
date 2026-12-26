import { nilai, bicara } from './mascot.js';

// Tambah materi baru cukup dengan menambah satu objek di sini
const MATERI = [
  { judul: 'Perkalian', isi: 'Perkalian adalah penjumlahan berulang: 4 × 3 = 3 + 3 + 3 + 3.',
    kartu: [['7 × 8', '56'], ['6 × 9', '54'], ['12 × 12', '144'], ['8 × 8', '64']] },
  { judul: 'Pecahan', isi: 'Samakan penyebut sebelum menjumlah. Membagi = mengalikan dengan kebalikannya.',
    kartu: [['1/2 + 1/4', '3/4'], ['3/4 sebagai persen', '75%'], ['2/3 × 3/5', '2/5'], ['1/2 ÷ 1/4', '2']] },
  { judul: 'FPB dan KPK', isi: 'FPB: pangkat terkecil dari faktor yang sama. KPK: pangkat terbesar dari semua faktor.',
    kartu: [['FPB 12 dan 18', '6'], ['KPK 4 dan 6', '12'], ['FPB 20 dan 30', '10'], ['KPK 5 dan 8', '40']] },
  { judul: 'Luas dan keliling', isi: 'Persegi: L = s², K = 4s. Segitiga: L = ½ × alas × tinggi.',
    kartu: [['Luas persegi sisi 9', '81'], ['Keliling persegi sisi 7', '28'], ['Luas segitiga a=10, t=6', '30'], ['Luas persegi panjang 8 × 5', '40']] }
];

const sec = document.querySelector('#t7');
sec.innerHTML = MATERI.map((m, i) => `<article class="kartu" style="--i:${i}">
<h2>${m.judul}</h2><p>${m.isi}</p>
<div class="row"><button class="btn" data-m="flash" data-i="${i}">Flashcard</button>
<button class="btn alt" data-m="kuis" data-i="${i}">Kuis</button></div></article>`).join('');

const dlg = document.createElement('dialog');
dlg.className = 'pop-materi';
document.body.append(dlg);
const acak = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
let m, mode, soal, no, skor, jeda;

function tampil() {
  const tutup = '<button class="btn alt" data-x="tutup">Tutup</button>';
  if (no >= soal.length) {
    dlg.innerHTML = `<h2>Selesai</h2><p>${mode === 'kuis' ? `Skor kamu ${skor} dari ${soal.length}.` : 'Semua kartu sudah dibuka.'}</p>
<div class="row"><button class="btn" data-x="ulang">Ulangi</button>${tutup}</div>`;
    return bicara('Kerja bagus, satu materi selesai!', 'lompat');
  }
  const [q, a] = soal[no];
  const kepala = `<p class="note">${m.judul}, ${no + 1} dari ${soal.length}</p>`;
  dlg.innerHTML = kepala + (mode === 'flash'
    ? `<button class="flip" data-x="balik" aria-live="polite"><span>${q}</span><span hidden>${a}</span></button>
<div class="row"><button class="btn" data-x="lanjut">Kartu berikutnya</button>${tutup}</div>`
    : `<div class="q hq">${q}</div><div class="pilihan">${acak(m.kartu.map(k => k[1])).map(v => `<button class="btn alt" data-v="${v}">${v}</button>`).join('')}</div>
<p class="fb" aria-live="polite"></p><div class="row">${tutup}</div>`);
}
function mulai() { soal = acak(m.kartu); no = skor = 0; tampil(); }

sec.onclick = e => {
  const b = e.target.closest('[data-m]');
  if (!b) return;
  m = MATERI[b.dataset.i]; mode = b.dataset.m;
  mulai(); dlg.showModal();
};
dlg.onclick = e => {
  const b = e.target.closest('button');
  if (!b) { if (e.target === dlg) dlg.close(); return; }
  const x = b.dataset.x;
  if (x === 'tutup') dlg.close();
  else if (x === 'ulang') mulai();
  else if (x === 'lanjut') { no++; tampil(); }
  else if (x === 'balik') {
    [...b.children].forEach(s => (s.hidden = !s.hidden));
    b.animate([{ transform: 'rotateY(90deg)' }, { transform: 'none' }], 250);
  } else if (b.dataset.v !== undefined) {
    const jawab = soal[no][1], ok = b.dataset.v === jawab, fb = dlg.querySelector('.fb');
    if (ok) skor++;
    dlg.querySelectorAll('[data-v]').forEach(o => (o.disabled = true));
    fb.textContent = ok ? 'Benar!' : `Belum tepat. Jawabannya ${jawab}.`;
    fb.className = `fb ${ok ? 'ok' : 'no'}`;
    nilai(ok, fb);
    // Maskot ikut pindah ke dalam dialog agar tetap terlihat
    const mk = document.querySelector('.maskot');
    dlg.append(mk);
    jeda = setTimeout(() => { document.body.append(mk); no++; tampil(); }, 1500);
  }
};
dlg.addEventListener('close', () => { clearTimeout(jeda); document.body.append(document.querySelector('.maskot')); });
