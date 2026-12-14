# Valentine Frame

Bingkai animasi untuk video vertikal 1080 × 1920, 30 fps, 12 detik tanpa suara. Letakkan MOV ProRes 4444 di atas video atau foto dengan mode Normal. Sesuaikan ukuran foto hingga menutup seluruh kanvas jika ingin gambar terlihat di sela dedaunan. Area tengah dari x 190 hingga 889 dan y 345 hingga 1574 selalu transparan. Seluruh bingkai ikut menghilang di akhir.

## Waktu

- 0–1 detik — Garis emas terbentuk, daun terbuka, mawar mekar bergantian, lalu hati dan pita muncul.
- 1–11 detik — Hati berayun, daun bergerak pelan dan pantulan cahaya melintasi ornamen.
- 11–12 detik — Ornamen menguncup, pita menyusut dan garis emas memendek hingga kanvas kosong.

## Mengubah gambar atau gerak

Buka Preview.html di peramban untuk melihat animasi, memilih warna latar uji, atau menggeser waktu. Jika peramban terasa berat, gunakan MP4 untuk menilai kecepatan gerakan. Latar ungu gelap hanya muncul di MP4. WebP merupakan pratinjau transparan yang memutar ulang keseluruhan animasi.

Edit valentine.js untuk mengubah desain. Seluruh gambar berupa vektor prosedural dengan warna sRGB. Gerakan dihitung dari indeks frame dengan fase tetap tanpa angka acak.

- shades mengatur palet tiap jenis mawar. rose dan blossom membentuk kelopak.
- bouquet menata bunga, tunas, dedaunan dan hati pada keempat sudut.
- border dan sideOrnaments membentuk garis luar serta sulur di samping.
- heart, necklace, bow dan finish mengatur kilau, ayunan, pita dan partikel.
- IN dan OUT mengatur durasi masuk dan keluar dalam detik. Keduanya bernilai 1. Gerak ayunan dan kilau mengikuti waktu asli. Fungsi cue menerima waktu mulai, durasi masuk, waktu selesai dan durasi keluar dalam detik. draw menerima nomor frame 0–359.

## Render ulang

Siapkan Node.js 22, Python dengan Pillow yang mendukung WebP animasi, FFmpeg dengan prores_ks dan libx264, serta FFprobe. Buka terminal di folder hasil ekstraksi yang berisi package.json. Jalankan di folder baru agar hasil lama tetap aman.

```sh
npm ci --ignore-scripts --no-audit --no-fund
node source/render.cjs poses 0 9 18 30 118 330 345 359
node source/batch.cjs frames
python -B source/deliver.py frames
```

Perintah poses bersifat opsional. Pisahkan contoh pose dari 360 PNG produksi. Render produksi memakai empat proses dengan supersampling 2×. Jika FFmpeg dan FFprobe belum tersedia di PATH, tambahkan --bin beserta lokasi folder keduanya pada perintah Python.

Skrip ekspor memeriksa setiap frame hasil decode terhadap sumber, area tengah, batas gambar, awal dan akhir, durasi, serta jumlah trek video dan audio. Folder reports di dalam ZIP berisi hasil pemeriksaan render awal.
