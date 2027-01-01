import { $ } from './utils.js';
import { bukaMateriMode } from '../enhance/materi.js';

// Tab utama
const tabs = [...document.querySelectorAll('nav button')];
function aktifkanTab(targetId) {
  tabs.forEach(x => {
    const match = x.dataset.t === targetId;
    x.setAttribute('aria-selected', match);
    $('#' + x.dataset.t).hidden = !match;
    if (match) x.scrollIntoView({ inline: 'center', block: 'nearest' });
  });
  if (targetId === 't2') $('#in').focus();
}

tabs.forEach(b => b.onclick = () => aktifkanTab(b.dataset.t));

// Tombol CTA di Hero Landing Page
document.querySelectorAll('[data-jump]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.jump;
    const mode = btn.dataset.mode;
    aktifkanTab(target);
    if (target === 't7' && mode) bukaMateriMode(mode);
    const ws = $('#workspace');
    if (ws) ws.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
