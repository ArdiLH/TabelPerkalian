const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Magnetic button: hanya untuk mouse, didelegasikan agar tombol baru ikut
let last;
const lepas = () => { if (last) last.style.translate = ''; last = null; };
if (!calm && matchMedia('(pointer: fine)').matches) {
  document.addEventListener('pointermove', e => {
    const b = e.target.closest('.btn, nav button, .kofab');
    if (b !== last) lepas();
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.translate = `${(e.clientX - r.left - r.width / 2) * .18}px ${(e.clientY - r.top - r.height / 2) * .3}px`;
    last = b;
  });
  document.addEventListener('pointerleave', lepas);
}

// Text scramble untuk judul
function scramble(el) {
  const asli = el.dataset.teks ||= el.textContent;
  if (calm) return;
  clearInterval(el.t);
  let i = 0;
  el.t = setInterval(() => {
    el.textContent = [...asli].map((c, n) => n < i || c === ' ' ? c : '+−×÷=123456789'[Math.random() * 14 | 0]).join('');
    if ((i += .5) > asli.length) { clearInterval(el.t); el.textContent = asli; }
  }, 35);
}
const mark = document.querySelector('h1 mark');
scramble(mark);
mark.addEventListener('pointerenter', () => scramble(mark));

// Typewriter untuk subjudul
export function ketik(el, teks) {
  clearInterval(el.t);
  if (calm) { el.textContent = teks; return; }
  let i = 0;
  el.t = setInterval(() => {
    el.textContent = teks.slice(0, ++i);
    if (i >= teks.length) clearInterval(el.t);
  }, 22);
}
const sub = document.querySelector('.sub');
sub.setAttribute('aria-label', sub.textContent);
sub.style.minHeight = sub.offsetHeight + 'px';
ketik(sub, sub.textContent);

// Ledakan simbol saat jawaban benar
export function rayakan(el) {
  if (calm) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('i');
    p.className = 'confetti';
    p.textContent = '★+×÷'[i % 4];
    p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top}px;color:hsl(${i * 47} 80% 52%)`;
    document.body.append(p);
    p.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${(Math.random() - .5) * 260}px,${(Math.random() - .7) * 200}px) rotate(300deg)`, opacity: 0 }], 900).onfinish = () => p.remove();
  }
}
