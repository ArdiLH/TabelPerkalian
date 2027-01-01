import svg from '../assets/maskot.svg?raw';
import { ketik, rayakan } from './effects.js';

const pilih = a => a[Math.random() * a.length | 0];
const TIPS = [
  'Kali 9? Kalikan 10, lalu kurangi angkanya sekali!',
  'Kali 5 sama dengan kali 10 lalu dibagi 2.',
  'Habis dibagi 3 kalau jumlah semua digitnya habis dibagi 3.',
  'Coba Flashcard FPB & KPK dengan tombol Acak untuk soal baru terus!',
  'Di Kuis Interaktif, setiap kali mulai ulang soalnya diacak lagi!'
];
const BENAR = ['Hebat, benar!', 'Mantap! Lanjutkan.', 'Tepat sekali!', 'Keren, jawabanmu pas!'];
const SALAH = ['Belum tepat. Lihat jawabannya, lalu coba lagi.', 'Tidak apa-apa, pelan-pelan saja!'];

// 1. Hero 3D Mascot (besar di landing page)
const heroBtn = document.querySelector('#heroMascot');
const heroBubble = document.querySelector('#heroBubble');
if (heroBtn) heroBtn.innerHTML = svg;

// 2. Floating helper mascot (sudut kiri bawah saat scroll/latihan)
const box = document.createElement('div');
box.className = 'maskot';
box.innerHTML = `<div class="balon" role="status" hidden></div>
<button type="button" class="mk" aria-label="Si Jenius, klik untuk minta tips">${svg}</button>`;
document.body.append(box);
const balon = box.querySelector('.balon'), mk = box.querySelector('.mk');

function triggerAnim(el, aksi) {
  if (!el) return;
  el.classList.remove('lambai', 'lompat', 'geleng');
  void el.offsetWidth;
  el.classList.add(aksi);
}

let timer;
export function bicara(teks, aksi = 'lambai') {
  clearTimeout(timer);
  balon.hidden = false;
  ketik(balon, teks);
  if (heroBubble) heroBubble.textContent = teks;
  triggerAnim(mk, aksi);
  triggerAnim(heroBtn, aksi);
  timer = setTimeout(() => { balon.hidden = true; }, 5000);
}

if (heroBtn) {
  heroBtn.onclick = () => bicara(pilih(TIPS), pilih(['lambai', 'lompat']));
}
mk.onclick = () => bicara(pilih(TIPS), pilih(['lambai', 'lompat']));

export function nilai(benar, el) {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && el) {
    el.animate(benar
      ? [{ scale: .88 }, { scale: 1.08 }, { scale: 1 }]
      : [0, -8, 8, -5, 0].map(x => ({ translate: `${x}px` })), 380);
  }
  if (benar && el) rayakan(el);
  bicara(pilih(benar ? BENAR : SALAH), benar ? 'lompat' : 'geleng');
}

// Pantau umpan balik dari fitur latihan tabel / faktor
new MutationObserver(list => list.forEach(({ target: t }) => {
  if (t.matches('.fb.ok, .fb.no') && t.id !== 'fcFb' && t.id !== 'kzFb') {
    nilai(t.classList.contains('ok'), t);
  }
})).observe(document.querySelector('main'), { subtree: true, attributeFilter: ['class'] });

// Mata mengikuti kursor (baik di hero maupun floating mascot)
document.addEventListener('pointermove', e => {
  [heroBtn, mk].forEach(btn => {
    const svgEl = btn && btn.querySelector('svg');
    if (!svgEl) return;
    const r = btn.getBoundingClientRect();
    if (r.width === 0) return;
    const x = Math.max(-1, Math.min(1, (e.clientX - r.x - r.width / 2) / 340));
    svgEl.style.setProperty('--lihat', `${x * 8}px`);
  });
});

setTimeout(() => triggerAnim(heroBtn, 'lambai'), 500);
