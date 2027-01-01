import { nilai, bicara } from './mascot.js';

const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pilih = arr => arr[Math.floor(Math.random() * arr.length)];
const acak = arr => arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);
const norm = s => String(s).trim().toLowerCase().replace(/\s+/g, '').replace(',', '.');

function buatOpsi(benar, kandidat) {
  const set = new Set([String(benar)]);
  for (const k of kandidat) {
    if (set.size >= 4) break;
    const s = String(k);
    if (s && s !== '0' && !s.includes('NaN') && !set.has(s)) set.add(s);
  }
  let offset = 1;
  while (set.size < 4) {
    const num = Number(benar);
    const alt = Number.isFinite(num) ? String(Math.max(1, num + (offset % 2 ? offset : -offset))) : `${benar} (${offset})`;
    set.add(alt);
    offset++;
  }
  return acak([...set]);
}

function simpPecahan(n, d) {
  const g = gcd(Math.abs(n), Math.abs(d));
  n /= g; d /= g;
  return d === 1 ? String(n) : `${n}/${d}`;
}

// Generator soal prosedural agar angka selalu acak & tidak berulang
const GENERATORS = {
  fpbkpk() {
    const bases = [2, 3, 4, 5, 6, 8, 9, 10, 12];
    const base = pilih(bases);
    let m1 = rnd(2, 7), m2 = rnd(2, 7);
    while (m1 === m2) m2 = rnd(2, 8);
    const a = base * m1, b = base * m2;
    const fpb = gcd(a, b), kpk = lcm(a, b);
    const tanyaFPB = Math.random() < 0.5;
    if (tanyaFPB) {
      return {
        q: `FPB dari ${a} dan ${b}`,
        a: String(fpb),
        exp: `Faktor persekutuan terbesar dari ${a} dan ${b} adalah ${fpb}.`,
        opsi: buatOpsi(fpb, [kpk, fpb * 2, Math.max(1, Math.floor(fpb / 2)), base + 1, fpb + 2, a])
      };
    }
    return {
      q: `KPK dari ${a} dan ${b}`,
      a: String(kpk),
      exp: `Kelipatan persekutuan terkecil dari ${a} dan ${b} adalah ${kpk}.`,
      opsi: buatOpsi(kpk, [fpb, a * b, Math.floor(kpk / 2), kpk + fpb, kpk + base, kpk * 2])
    };
  },

  perkalian() {
    const tipe = rnd(1, 3);
    if (tipe === 1) {
      const a = rnd(3, 15), b = rnd(3, 15), ans = a * b;
      return {
        q: `${a} × ${b}`,
        a: String(ans),
        exp: `${a} × ${b} = ${ans}.`,
        opsi: buatOpsi(ans, [ans + a, Math.max(2, ans - b), ans + 10, (a + 1) * b, a * (b - 1)])
      };
    }
    if (tipe === 2) {
      const a = rnd(3, 12), b = rnd(3, 14), c = a * b;
      return {
        q: `${c} ÷ ${a}`,
        a: String(b),
        exp: `Karena ${a} × ${b} = ${c}, maka ${c} ÷ ${a} = ${b}.`,
        opsi: buatOpsi(b, [b + 1, Math.max(2, b - 1), b + 2, a, b + 3])
      };
    }
    const n = rnd(4, 20), ans = n * n;
    return {
      q: `${n}² (${n} × ${n})`,
      a: String(ans),
      exp: `${n} pangkat 2 = ${n} × ${n} = ${ans}.`,
      opsi: buatOpsi(ans, [n * 2, ans + n, Math.max(4, ans - n), (n + 1) * (n + 1), ans + 4])
    };
  },

  pecahan() {
    const tipe = rnd(1, 4);
    if (tipe === 1) {
      // Penjumlahan atau pengurangan pecahan
      const d1 = pilih([2, 3, 4, 5, 6, 8, 10]);
      const d2 = pilih([2, 3, 4, 5, 6, 8, 10]);
      const n1 = rnd(1, d1 - 1), n2 = rnd(1, d2 - 1);
      const isAdd = Math.random() < 0.6 || (n1 * d2 <= n2 * d1);
      const num = isAdd ? n1 * d2 + n2 * d1 : n1 * d2 - n2 * d1;
      const den = d1 * d2;
      const ans = simpPecahan(num, den);
      const sym = isAdd ? '+' : '−';
      return {
        q: `${n1}/${d1} ${sym} ${n2}/${d2}`,
        a: ans,
        exp: `Samakan penyebut menjadi ${lcm(d1, d2)}, lalu sederhanakan menjadi ${ans}.`,
        opsi: buatOpsi(ans, [
          simpPecahan(n1 + n2, d1 + d2),
          simpPecahan(num + 1, den),
          simpPecahan(Math.max(1, num - 1), den),
          `${n1 + n2}/${d1 * d2}`,
          simpPecahan(num + 2, den)
        ])
      };
    }
    if (tipe === 2) {
      // Perkalian pecahan
      const d1 = rnd(2, 7), d2 = rnd(2, 7);
      const n1 = rnd(1, d1 - 1), n2 = rnd(1, d2 - 1);
      const ans = simpPecahan(n1 * n2, d1 * d2);
      return {
        q: `${n1}/${d1} × ${n2}/${d2}`,
        a: ans,
        exp: `Kalikan pembilang (${n1}×${n2}) dan penyebut (${d1}×${d2}), lalu sederhanakan: ${ans}.`,
        opsi: buatOpsi(ans, [
          simpPecahan(n1 * d2, d1 * n2),
          simpPecahan(n1 + n2, d1 * d2),
          simpPecahan(n1 * n2 + 1, d1 * d2),
          simpPecahan(n1 * n2, d1 + d2)
        ])
      };
    }
    if (tipe === 3) {
      // Pembagian pecahan
      const d1 = rnd(2, 6), d2 = rnd(2, 6);
      const n1 = rnd(1, d1 - 1), n2 = rnd(1, d2 - 1);
      const ans = simpPecahan(n1 * d2, d1 * n2);
      return {
        q: `${n1}/${d1} ÷ ${n2}/${d2}`,
        a: ans,
        exp: `Bagi = kali kebalikan: ${n1}/${d1} × ${d2}/${n2} = ${ans}.`,
        opsi: buatOpsi(ans, [
          simpPecahan(n1 * n2, d1 * d2),
          simpPecahan(d1 * n2, n1 * d2),
          simpPecahan(n1 * d2 + 1, d1 * n2),
          simpPecahan(n1 + d2, d1 + n2)
        ])
      };
    }
    // Pecahan ke persen
    const pairs = [['1/2', '50%'], ['1/4', '25%'], ['3/4', '75%'], ['1/5', '20%'], ['2/5', '40%'], ['3/5', '60%'], ['4/5', '80%'], ['1/10', '10%'], ['3/10', '30%'], ['7/10', '70%'], ['1/8', '12.5%'], ['1/20', '5%']];
    const [p, pct] = pilih(pairs);
    return {
      q: `${p} dalam persen`,
      a: pct,
      exp: `${p} × 100% = ${pct}.`,
      opsi: buatOpsi(pct, ['25%', '50%', '75%', '20%', '40%', '60%', '10%', '80%'])
    };
  },

  geometri() {
    const tipe = rnd(1, 5);
    if (tipe === 1) {
      const s = rnd(4, 20), ans = s * s;
      return { q: `Luas persegi dengan sisi ${s}`, a: String(ans), exp: `L = s × s = ${s} × ${s} = ${ans}.`, opsi: buatOpsi(ans, [s * 4, ans + s, Math.max(4, ans - s), (s + 1) * (s + 1)]) };
    }
    if (tipe === 2) {
      const s = rnd(4, 25), ans = s * 4;
      return { q: `Keliling persegi dengan sisi ${s}`, a: String(ans), exp: `K = 4 × s = 4 × ${s} = ${ans}.`, opsi: buatOpsi(ans, [s * s, s * 2, ans + 4, Math.max(4, ans - 4)]) };
    }
    if (tipe === 3) {
      const p = rnd(6, 18), l = rnd(3, p - 1), ans = p * l;
      return { q: `Luas persegi panjang ${p} × ${l}`, a: String(ans), exp: `L = p × l = ${p} × ${l} = ${ans}.`, opsi: buatOpsi(ans, [2 * (p + l), ans + p, Math.max(4, ans - l), p + l]) };
    }
    if (tipe === 4) {
      const p = rnd(6, 16), l = rnd(3, p - 1), ans = 2 * (p + l);
      return { q: `Keliling persegi panjang p=${p}, l=${l}`, a: String(ans), exp: `K = 2 × (${p} + ${l}) = ${ans}.`, opsi: buatOpsi(ans, [p + l, p * l, ans + 2, Math.max(4, ans - 4)]) };
    }
    const a = rnd(2, 10) * 2, t = rnd(3, 14), ans = (a * t) / 2;
    return { q: `Luas segitiga alas=${a}, tinggi=${t}`, a: String(ans), exp: `L = ½ × ${a} × ${t} = ${ans}.`, opsi: buatOpsi(ans, [a * t, a + t, ans + a, Math.max(2, ans - t)]) };
  },

  aritmetika() {
    const tipe = rnd(1, 3);
    if (tipe === 1) {
      const a = rnd(15, 89), b = rnd(12, 79), ans = a + b;
      return { q: `${a} + ${b}`, a: String(ans), exp: `${a} + ${b} = ${ans}.`, opsi: buatOpsi(ans, [ans + 10, ans - 10, ans + 2, Math.max(10, ans - 2)]) };
    }
    if (tipe === 2) {
      const b = rnd(14, 65), ans = rnd(15, 75), a = b + ans;
      return { q: `${a} − ${b}`, a: String(ans), exp: `${a} − ${b} = ${ans}.`, opsi: buatOpsi(ans, [ans + 10, Math.max(2, ans - 10), a + b, ans + 2]) };
    }
    const x = rnd(12, 48), b = rnd(15, 55), c = x + b;
    return { q: `… + ${b} = ${c}`, a: String(x), exp: `${c} − ${b} = ${x}.`, opsi: buatOpsi(x, [c + b, x + 10, Math.max(2, x - 10), x + 2]) };
  }
};

GENERATORS.campuran = () => {
  const keys = ['fpbkpk', 'perkalian', 'pecahan', 'geometri', 'aritmetika'];
  return GENERATORS[pilih(keys)]();
};

const MATERI = [
  { id: 'fpbkpk', ikon: '🌳', judul: 'FPB dan KPK', isi: 'Latihan mencari Faktor Persekutuan Terbesar & Kelipatan Persekutuan Terkecil dengan angka acak.', gen: GENERATORS.fpbkpk },
  { id: 'perkalian', ikon: '✖️', judul: 'Perkalian & Pembagian', isi: 'Perkalian, pembagian, dan bilangan kuadrat dengan variasi angka yang terus berganti.', gen: GENERATORS.perkalian },
  { id: 'pecahan', ikon: '🍕', judul: 'Pecahan & Persen', isi: 'Tambah, kurang, kali, bagi pecahan, serta konversi pecahan ke bentuk persen.', gen: GENERATORS.pecahan },
  { id: 'geometri', ikon: '📐', judul: 'Luas & Keliling', isi: 'Menghitung luas dan keliling persegi, persegi panjang, dan segitiga.', gen: GENERATORS.geometri },
  { id: 'aritmetika', ikon: '⚡', judul: 'Hitung Cepat', isi: 'Penjumlahan, pengurangan, dan melengkapi angka yang hilang untuk melatih ketelitian.', gen: GENERATORS.aritmetika },
  { id: 'campuran', ikon: '🎲', judul: 'Campuran Semua', isi: 'Gabungan semua topik matematika di atas dalam satu sesi latihan acak!', gen: GENERATORS.campuran }
];

const sec = document.querySelector('#t7');

let state = {
  view: 'menu', // 'menu' | 'flash' | 'kuis'
  materi: MATERI[0],
  jumlahKuis: 10,
  kartuSekarang: null,
  terjawab: false,
  streakFlash: 0,
  totalFlash: 0,
  benarFlash: 0,
  soalKuis: [],
  no: 0,
  skor: 0,
  salahList: []
};

function buatSoalUnik(gen, jumlah) {
  const hasil = [];
  const seen = new Set();
  let guard = 0;
  while (hasil.length < jumlah && guard < jumlah * 25) {
    guard++;
    const item = gen();
    if (!seen.has(item.q)) {
      seen.add(item.q);
      hasil.push(item);
    }
  }
  while (hasil.length < jumlah) hasil.push(gen());
  return hasil;
}

function nextFlashcard() {
  let item = state.materi.gen();
  let guard = 0;
  while (state.kartuSekarang && item.q === state.kartuSekarang.q && guard < 15) {
    item = state.materi.gen();
    guard++;
  }
  state.kartuSekarang = item;
  state.terjawab = false;
  render();
  const inp = sec.querySelector('#fcInput');
  if (inp) inp.focus();
}

function mulaiKuis(materi, jumlah = state.jumlahKuis) {
  state.materi = materi;
  state.jumlahKuis = jumlah;
  state.view = 'kuis';
  state.soalKuis = buatSoalUnik(materi.gen, jumlah);
  state.no = 0;
  state.skor = 0;
  state.salahList = [];
  render();
}

function mulaiFlashcard(materi) {
  state.materi = materi;
  state.view = 'flash';
  state.streakFlash = 0;
  state.totalFlash = 0;
  state.benarFlash = 0;
  state.kartuSekarang = null;
  nextFlashcard();
}

function renderMenu() {
  sec.innerHTML = `
    <div class="panel-head">
      <div>
        <h2 class="panel-title">Flashcard &amp; Kuis Interaktif</h2>
        <p class="note" style="margin:0">Pilih materi di bawah. Setiap soal diacak otomatis dengan angka baru agar kamu bisa terus berlatih.</p>
      </div>
    </div>
    <div class="materi-grid">
      ${MATERI.map((m, i) => `
        <article class="materi-card">
          <div class="materi-ico" aria-hidden="true">${m.ikon}</div>
          <h3>${m.judul}</h3>
          <p>${m.isi}</p>
          <div class="row" style="margin-top:auto;margin-bottom:0">
            <button class="btn" data-m="flash" data-i="${i}">⚡ Flashcard</button>
            <button class="btn alt" data-m="kuis" data-i="${i}">🎯 Kuis Acak</button>
          </div>
        </article>
      `).join('')}
    </div>`;
}

function renderFlash() {
  const item = state.kartuSekarang;
  sec.innerHTML = `
    <div class="arena-head">
      <button class="btn alt" data-act="menu">← Semua Materi</button>
      <div class="arena-title">${state.materi.ikon} Flashcard: <b>${state.materi.judul}</b></div>
      <div class="arena-badges">
        <span>Benar <b>${state.benarFlash}/${state.totalFlash}</b></span>
        <span>Beruntun <b>${state.streakFlash}</b></span>
      </div>
    </div>
    <div class="arena-body">
      <div class="fc-card" id="fcCard">
        <div class="fc-face fc-front">
          <span class="fc-tag">Pertanyaan</span>
          <div class="fc-q">${item.q} = ?</div>
          <span class="fc-sub">Ketik jawabanmu di bawah, atau balik kartu untuk melihat cara</span>
        </div>
        <div class="fc-face fc-back" hidden>
          <span class="fc-tag ok">Jawaban</span>
          <div class="fc-q">${item.a}</div>
          <p class="fc-exp">${item.exp}</p>
        </div>
      </div>

      <div class="fc-controls">
        <div class="ans" style="margin-bottom:10px">
          <input type="text" id="fcInput" inputmode="text" placeholder="Ketik jawaban…" autocomplete="off" aria-label="Jawaban flashcard">
          <button class="btn" id="fcCheck" data-act="fc-check">Cek Jawaban</button>
        </div>
        <div class="fb" id="fcFb" aria-live="polite"></div>
        <div class="row" style="justify-content:center;margin-top:12px;margin-bottom:0">
          <button class="btn" data-act="fc-acak">🎲 Acak Soal Baru</button>
          <button class="btn alt" data-act="fc-balik">🔄 Balik Kartu</button>
        </div>
      </div>
    </div>`;
}

function renderKuis() {
  if (state.no >= state.soalKuis.length) {
    const total = state.soalKuis.length;
    const pct = Math.round((state.skor / total) * 100);
    return sec.innerHTML = `
      <div class="arena-head">
        <button class="btn alt" data-act="menu">← Semua Materi</button>
        <div class="arena-title">${state.materi.ikon} Hasil Kuis: <b>${state.materi.judul}</b></div>
      </div>
      <div class="quiz-done">
        <div class="done-score">${pct}%</div>
        <h3>${pct >= 80 ? 'Luar Biasa!' : pct >= 50 ? 'Bagus! Terus Berlatih!' : 'Ayo Coba Lagi!'}</h3>
        <p>Skor kamu <b>${state.skor}</b> dari <b>${total}</b> soal.</p>
        ${state.salahList.length ? `
          <div class="review-box">
            <b>Ringkasan yang perlu diulang:</b>
            <ul>${state.salahList.map(s => `<li><b>${s.q}</b> = ${s.a} <span class="note">(${s.exp})</span></li>`).join('')}</ul>
          </div>` : '<p class="fb ok">Semua soal terjawab dengan tepat!</p>'}
        <div class="row" style="justify-content:center;margin-top:16px">
          <button class="btn" data-act="kuis-ulang">🔄 Mulai Ulang (Soal Baru)</button>
          <button class="btn alt" data-act="menu">Pilih Materi Lain</button>
        </div>
      </div>`;
  }

  const item = state.soalKuis[state.no];
  const progress = Math.round(((state.no) / state.soalKuis.length) * 100);
  sec.innerHTML = `
    <div class="arena-head">
      <button class="btn alt" data-act="menu">← Semua Materi</button>
      <div class="arena-title">${state.materi.ikon} Kuis: <b>${state.materi.judul}</b></div>
      <div class="arena-badges">
        <span>Soal <b>${state.no + 1}/${state.soalKuis.length}</b></span>
        <span>Skor <b>${state.skor}</b></span>
      </div>
    </div>
    <div class="prog-wrap" aria-hidden="true"><div class="prog-bar" style="width:${progress}%"></div></div>
    <div class="arena-body">
      <div class="row" style="justify-content:space-between;margin-bottom:8px">
        <span class="note" style="margin:0">Jumlah soal:</span>
        <div class="row" style="margin:0;gap:6px">
          ${[5, 10, 15].map(n => `<button class="btn ${state.jumlahKuis === n ? '' : 'alt'}" style="padding:5px 10px;font-size:.82rem" data-qcount="${n}">${n} Soal</button>`).join('')}
        </div>
      </div>
      <div class="q hq" style="margin:18px 0">${item.q} = ?</div>
      <div class="pilihan">
        ${item.opsi.map((v, idx) => `<button class="btn alt opsi-btn" data-v="${v}"><span class="opsi-num">${idx + 1}</span><span>${v}</span></button>`).join('')}
      </div>
      <div class="fb" id="kzFb" aria-live="polite" style="margin-top:14px"></div>
      <div class="row" style="justify-content:center;margin-top:10px;margin-bottom:0">
        <button class="btn alt" data-act="kuis-ulang">🔄 Acak Ulang Kuis</button>
      </div>
    </div>`;
}

function render() {
  if (state.view === 'menu') renderMenu();
  else if (state.view === 'flash') renderFlash();
  else renderKuis();
}

function cekFlashcard() {
  if (state.terjawab) {
    nextFlashcard();
    return;
  }
  const inp = sec.querySelector('#fcInput');
  const fb = sec.querySelector('#fcFb');
  if (!inp || !fb) return;
  const val = norm(inp.value);
  if (!val) { inp.focus(); return; }

  const item = state.kartuSekarang;
  const target = norm(item.a);
  const ok = val === target || (isFinite(val) && isFinite(target) && Math.abs(Number(val) - Number(target)) < 0.005);

  state.terjawab = true;
  state.totalFlash++;
  if (ok) {
    state.benarFlash++;
    state.streakFlash++;
    fb.textContent = `Benar! ${item.q} = ${item.a}`;
    fb.className = 'fb ok';
  } else {
    state.streakFlash = 0;
    fb.textContent = `Belum tepat. Jawabannya ${item.a}. (${item.exp})`;
    fb.className = 'fb no';
  }
  nilai(ok, fb);
  const badges = sec.querySelector('.arena-badges');
  if (badges) badges.innerHTML = `<span>Benar <b>${state.benarFlash}/${state.totalFlash}</b></span><span>Beruntun <b>${state.streakFlash}</b></span>`;
  const btn = sec.querySelector('#fcCheck');
  if (btn) btn.textContent = 'Soal Berikutnya →';
}

sec.addEventListener('click', e => {
  const mBtn = e.target.closest('[data-m]');
  if (mBtn) {
    const m = MATERI[Number(mBtn.dataset.i)];
    if (mBtn.dataset.m === 'flash') mulaiFlashcard(m);
    else mulaiKuis(m);
    return;
  }

  const qCount = e.target.closest('[data-qcount]');
  if (qCount) {
    mulaiKuis(state.materi, Number(qCount.dataset.qcount));
    return;
  }

  const actBtn = e.target.closest('[data-act]');
  if (actBtn) {
    const act = actBtn.dataset.act;
    if (act === 'menu') { state.view = 'menu'; render(); }
    else if (act === 'fc-acak') nextFlashcard();
    else if (act === 'fc-check') cekFlashcard();
    else if (act === 'fc-balik') {
      const card = sec.querySelector('#fcCard');
      if (!card) return;
      const front = card.querySelector('.fc-front'), back = card.querySelector('.fc-back');
      front.hidden = !front.hidden;
      back.hidden = !back.hidden;
      card.animate([{ transform: 'rotateY(90deg)' }, { transform: 'none' }], 240);
    }
    else if (act === 'kuis-ulang') mulaiKuis(state.materi, state.jumlahKuis);
    return;
  }

  const vBtn = e.target.closest('[data-v]');
  if (vBtn) {
    const item = state.soalKuis[state.no];
    const ok = vBtn.dataset.v === item.a;
    const fb = sec.querySelector('#kzFb');
    sec.querySelectorAll('.opsi-btn').forEach(b => {
      b.disabled = true;
      if (b.dataset.v === item.a) b.classList.add('opsi-ok');
      else if (b === vBtn && !ok) b.classList.add('opsi-no');
    });
    if (ok) state.skor++;
    else state.salahList.push(item);

    fb.textContent = ok ? `Benar! ${item.exp}` : `Belum tepat. Jawabannya ${item.a}. ${item.exp}`;
    fb.className = `fb ${ok ? 'ok' : 'no'}`;
    nilai(ok, fb);

    setTimeout(() => {
      if (state.view === 'kuis') {
        state.no++;
        render();
        if (state.no >= state.soalKuis.length) {
          bicara('Kerja bagus! Satu sesi kuis selesai!', 'lompat');
        }
      }
    }, 1150);
  }
});

sec.addEventListener('keydown', e => {
  if (e.target.id === 'fcInput' && e.key === 'Enter') {
    e.preventDefault();
    cekFlashcard();
  }
});

// Helper untuk tombol CTA di Hero Landing Page
export function bukaMateriMode(mode) {
  state.view = 'menu';
  if (mode === 'flash') mulaiFlashcard(MATERI[0]);
  else if (mode === 'kuis') mulaiKuis(MATERI[5]); // Campuran Semua
  else render();
}

render();
