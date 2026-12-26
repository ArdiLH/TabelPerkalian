import svg from '../assets/maskot.svg?raw';
import { ketik, rayakan } from './effects.js';

const pilih = a => a[Math.random() * a.length | 0];
const TIPS = [
  'Kali 9? Kalikan 10, lalu kurangi angkanya sekali.',
  'Kali 5 sama dengan kali 10 dibagi 2.',
  'Habis dibagi 3 kalau jumlah digitnya habis dibagi 3.',
  'Ulangi soal yang salah. Di situ kamu paling cepat berkembang.',
  'Buka tab Materi untuk flashcard dan kuis.'
];
const BENAR = ['Hebat, benar!', 'Mantap! Lanjutkan.', 'Tepat sekali!'];
const SALAH = ['Belum tepat. Lihat jawabannya, lalu coba lagi.', 'Tidak apa-apa, pelan-pelan saja.'];

const box = document.createElement('div');
box.className = 'maskot';
box.innerHTML = `<div class="balon" role="status" hidden></div>
<button type="button" class="mk" aria-label="Si Jenius, klik untuk minta tips">${svg}</button>`;
document.body.append(box);
const balon = box.querySelector('.balon'), mk = box.querySelector('.mk');

// Bagian tubuh dikenali dari urutan path pada SVG asli (desain tidak diubah)
const root = mk.querySelector('svg');
const parts = [...root.children];
function grup(nama, idx) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', nama);
  root.insertBefore(g, parts[idx[0]]);
  idx.forEach(i => g.append(parts[i]));
}
grup('antena', [0, 1]);
grup('tangan', [18, 19, 20]);
grup('mata', [28, 29, 30, 31]);
grup('mata', [32, 33, 34, 35]);

let timer;
export function bicara(teks, aksi = 'lambai') {
  clearTimeout(timer);
  balon.hidden = false;
  ketik(balon, teks);
  mk.classList.remove('lambai', 'lompat', 'geleng');
  void mk.offsetWidth; // ulangi animasi
  mk.classList.add(aksi);
  timer = setTimeout(() => (balon.hidden = true), 5000);
}
mk.onclick = () => bicara(pilih(TIPS), pilih(['lambai', 'lompat']));

export function nilai(benar, el) {
  // Web Animations API: tidak mengubah class, jadi pemantau tidak terpicu lagi
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.animate(benar
      ? [{ scale: .8 }, { scale: 1.12 }, { scale: 1 }]
      : [0, -9, 9, -6, 0].map(x => ({ translate: `${x}px` })), 400);
  }
  if (benar) rayakan(el);
  bicara(pilih(benar ? BENAR : SALAH), benar ? 'lompat' : 'geleng');
}

// Pantau semua kotak umpan balik lama tanpa mengubah logikanya
new MutationObserver(list => list.forEach(({ target: t }) => {
  if (t.matches('.fb.ok, .fb.no')) nilai(t.classList.contains('ok'), t);
})).observe(document.querySelector('main'), { subtree: true, attributeFilter: ['class'] });

// Mata mengikuti kursor
document.addEventListener('pointermove', e => {
  const r = mk.getBoundingClientRect();
  const x = Math.max(-1, Math.min(1, (e.clientX - r.x - r.width / 2) / 300));
  root.style.setProperty('--lihat', `${x * 8}px`);
});

setTimeout(() => bicara('Halo! Aku Si Jenius. Klik aku kalau butuh tips.'), 900);
