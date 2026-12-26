# Belajar Hitung

Web belajar matematika: tabel perkalian, latihan, hitung bertahap, faktor, hafalan SKD, pecahan, serta materi dengan flashcard dan kuis, ditemani maskot Si Jenius. Dibuat dengan Vite + JavaScript.

Ketik perintah di terminal VS Code satu per satu, lalu tekan Enter.

## 1. Buka di VS Code
Ekstrak `belajar-hitung.zip`. Di VS Code pilih **File → Open Folder**, pilih folder `belajar` (yang berisi `package.json`). Buka terminal: **Terminal → New Terminal**.

## 2. Pasang Node.js
Unduh versi **LTS** dari https://nodejs.org, pasang, lalu tutup dan buka lagi VS Code.

    node -v
    npm -v

Keduanya harus menampilkan angka versi. Jika PowerShell menolak `npm` ("running scripts is disabled"), ketik `npm.cmd` sebagai pengganti `npm`.

## 3. Pasang dependencies (di folder `belajar`)

    npm install

Hanya Vite yang dipasang. Hasilnya folder `node_modules` (jangan di-upload).

## 4. Migrasi
Sudah dikerjakan: `js/` menjadi `src/features/` (memakai `import`), `css/style.css` menjadi `src/styles/base.css`. Fitur lama tidak diubah logikanya.

## 5. Jalankan

    npm run dev

Buka alamat yang muncul (biasanya http://localhost:5173). Berhenti: `Ctrl+C`. Jangan buka `index.html` langsung atau lewat Live Server.

## 6. Testing

    npm run build
    npm run preview

Cek di browser (F12 → Console tidak boleh ada error merah; Ctrl+Shift+M untuk tampilan HP):
- Tujuh tab bisa dibuka dan dipakai.
- Jawaban benar/salah memunculkan animasi dan reaksi maskot.
- Materi: flashcard, kuis, tombol Tutup.
- Klik maskot; popup dan salin rekening kopi.

Jika ada error: baca nama file dan nomor baris di pesannya. Jika `vite` tidak dikenali, ulangi `npm install`.

## 7. Git
Pasang Git dari https://git-scm.com, lalu (cukup sekali):

    git config --global user.name "Nama Anda"
    git config --global user.email "email@contoh.com"

`.gitignore` sudah disediakan.

## 8 dan 9. Upload ke GitHub

### Cara A: repository lama `ArdiLH/TabelPerkalian` (disarankan, riwayat tetap ada)
Di folder lain (misalnya Documents):

    git clone https://github.com/ArdiLH/TabelPerkalian.git

Di File Explorer: hapus folder `css`, `js`, dan file `index.html` lama di `TabelPerkalian`. Salin seluruh isi folder `belajar` (termasuk `.github` dan `.gitignore`, kecuali `node_modules` dan `dist`) ke sana. Jangan hapus folder `.git`.

**Sebelum push**, di GitHub buka **Settings → Pages → Source**, ganti **Deploy from a branch** menjadi **GitHub Actions**. Wajib, karena Vite perlu di-build dulu.

    cd TabelPerkalian
    git add -A
    git commit -m "Migrasi ke Vite dan tambah fitur interaktif"
    git push

### Cara B: repository baru
Di github.com klik **+ → New repository**, beri nama, pilih Public, tanpa README. Atur Pages ke **GitHub Actions** seperti di atas. Lalu di folder `belajar`:

    git init
    git add -A
    git commit -m "Versi pertama"
    git branch -M main
    git remote add origin https://github.com/USERNAME/NAMA-REPO.git
    git push -u origin main

Saat diminta, login lewat browser. Lihat proses di tab **Actions**; setelah centang hijau, situs aktif (repo lama: https://ardilh.github.io/TabelPerkalian/).

## 10. Menjalankan lagi

    git clone https://github.com/ArdiLH/TabelPerkalian.git
    cd TabelPerkalian
    npm install
    npm run dev

Kalau folder sudah ada: `git pull`, lalu `npm run dev`. Setelah mengubah kode: `git add -A`, `git commit -m "keterangan"`, `git push`.

## Struktur

    index.html            halaman
    src/main.js           pintu masuk
    src/features/         fitur lama
    src/enhance/          effects.js (animasi), mascot.js, materi.js
    src/styles/           base.css, enhance.css
    src/assets/maskot.svg
    .github/workflows/    deploy otomatis

## Mengubah isi
- Materi, flashcard, kuis: array `MATERI` di `src/enhance/materi.js`.
- Tips maskot: `TIPS` di `src/enhance/mascot.js`.
- Tabel hafalan: `src/features/data.js`.
- Traktir kopi: `KOPI` di `src/features/kopi.js`.
- Bila `maskot.svg` diganti, sesuaikan nomor path pada `grup(...)` di `mascot.js`.
