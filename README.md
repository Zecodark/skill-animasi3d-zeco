# Skill Animasi 3D Zeco

Lima skill Codex untuk animasi karakter, cerita pendek, dan motion graphics. Pilih **Cinematic Blocky Animation** untuk mengatur akting dan kamera, atau **Motion by Zeco** untuk membuat overlay transparan.

[Galeri](#galeri) · [Instalasi](#instalasi) · [Contoh prompt](#contoh-prompt) · [Render ulang](#render-ulang)

## Galeri

Klik gambar atau judul untuk membuka MP4. Jika pemutar tidak muncul, unduh video dari halaman berkas.

| [Rocket Boy](samples/rocket-boy/preview.mp4) | [Duel Robot Plaza](samples/duel-robot/preview.mp4) | [Langsung Mancing](samples/mancing/preview.mp4) | [Valentine Frame](samples/valentine/preview.mp4) |
| :---: | :---: | :---: | :---: |
| [![Rocket Boy](samples/rocket-boy/cover.png)](samples/rocket-boy/preview.mp4) | [![Duel Robot Plaza](samples/duel-robot/cover.png)](samples/duel-robot/preview.mp4) | [![Langsung Mancing](samples/mancing/cover.png)](samples/mancing/preview.mp4) | [![Valentine Frame](samples/valentine/cover.png)](samples/valentine/preview.mp4) |
| Ekspresi · 6 dtk | Aksi dan SFX · 7 dtk | Cerita · 7 dtk | Bingkai · 12 dtk |

| [Ramadan Mosque](samples/ramadan/preview.mp4) | [Blood Flow](samples/blood-flow/preview.mp4) |
| :---: | :---: |
| [![Ramadan Mosque](samples/ramadan/cover.png)](samples/ramadan/preview.mp4) | [![Blood Flow](samples/blood-flow/cover.png)](samples/blood-flow/preview.mp4) |
| Masjid dan lentera · 10 dtk | Ilustrasi berulang · 8 dtk |

Video karakter disertakan sebagai contoh hasil. Tiga contoh overlay juga menyertakan kode yang bisa diedit dan laporan pemeriksaan alpha. Latar gelap hanya ada di pratinjau MP4. Render ulang untuk menghasilkan MOV ProRes 4444 transparan.

## Pilih skill

| Skill | Cocok untuk | Perangkat yang digunakan |
|---|---|---|
| [cinematic-blocky-animation](skills/cinematic-blocky-animation/SKILL.md) | Karakter, ekspresi, adegan aksi, pencahayaan dan kamera adaptif | Blender atau Three.js, Python, Remotion sesuai proyek |
| [blender-story-animation](skills/blender-story-animation/SKILL.md) | Cerita 3D dengan ekspresi grafis, tata kamera dan efek suara | Blender CLI atau MCP, Python |
| [blocky-3d-story-video](skills/blocky-3d-story-video/SKILL.md) | Produksi cerita vertikal dari template | Three.js, Remotion, Node.js, Python |
| [motion-by-zeco](skills/motion-by-zeco/SKILL.md) | Overlay, bingkai dan aset berulang tanpa audio secara default | Python, Pillow, FFmpeg, FFprobe, Blender sesuai aset |
| [motion-graphics-tsx](skills/motion-graphics-tsx/SKILL.md) | Animasi SVG dalam satu komponen React | Node.js, Playwright, Chromium, FFmpeg |

## Instalasi

Salin folder skill lengkap agar skrip, aset dan referensi ikut terpasang. Contoh PowerShell berikut melewati skill yang sudah ada.

```powershell
git clone https://github.com/Zecodark/skill-animasi3d-zeco.git
Set-Location skill-animasi3d-zeco
$dest = Join-Path $HOME '.codex/skills'
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Get-ChildItem ./skills -Directory | ForEach-Object {
    $target = Join-Path $dest $_.Name
    if (!(Test-Path -LiteralPath $target)) {
        Copy-Item -LiteralPath $_.FullName -Destination $target -Recurse
    }
}
```

Untuk memasang satu skill saja, salin folder pilihannya dari [skills](skills/) ke direktori skill Codex. Mulai sesi Codex baru dan panggil skill dengan tanda dolar.

- Untuk Three.js, gunakan salinan [template](skills/blocky-3d-story-video/template/), jalankan `npm install` lalu `npm run typecheck`. Dependensi Python ada di `requirements.txt`.
- Untuk renderer TSX, jalankan `npm ci` lalu `npx playwright install chromium` dari direktori skill tersebut.
- Untuk Blender, pastikan executable tersedia atau sertakan lokasi instalasinya dalam brief. Lihat [panduan Blender](skills/cinematic-blocky-animation/references/08-blender-pipeline.md).

## Contoh prompt

```text
$cinematic-blocky-animation Buat idle karakter 6 detik di Blender. Ekspresinya berubah dari sedih ke penasaran, terkejut, lalu tertawa. Kembalikan pose ke awal agar bisa diulang.

$blender-story-animation Buat animasi 7 detik anak keluar rumah menuju dermaga untuk memancing. Ikuti gerak karakter dan tambahkan SFX.

$blocky-3d-story-video Gunakan Three.js dan Remotion untuk membuat duel dua robot mainan di plaza. Durasi 7 detik, vertikal 9:16.

$motion-by-zeco Buat bingkai Valentine 9:16. Mawar mekar dan hati berayun. Masuk 1 detik, idle 10 detik, keluar 1 detik. Jaga bagian tengah transparan.

$motion-graphics-tsx Buat animasi ikon kado terbuka dengan SVG. Durasi 10 detik, loop mulus, tanpa suara.
```

## Render ulang

Buka `source/Preview.html` di browser dari salah satu contoh berikut untuk mencoba warna latar dan mengatur waktu pratinjau.

- [Valentine Frame](samples/valentine/source/README.md) · 1080 × 1920
- [Ramadan Mosque](samples/ramadan/source/README.md) · 1920 × 1080
- [Blood Flow](samples/blood-flow/source/README.md) · 1920 × 1080

Contoh perintah dari akar repositori dengan Node.js 22, Python, Pillow dengan dukungan WebP animasi, FFmpeg dan FFprobe tersedia di PATH.

```powershell
Set-Location samples/valentine
npm ci --ignore-scripts --no-audit --no-fund
node source/batch.cjs frames
python -B source/deliver.py frames
```

Untuk menjalankan pengujian skill karakter dari akar repositori, gunakan `python -B -m unittest discover -s skills/cinematic-blocky-animation/scripts`.

## Catatan aset

Folder skill menyertakan materi pendukung bawaan, termasuk template dan SFX. Periksa izin penggunaan masing-masing aset sebelum mendistribusikannya kembali. Lisensi font Poppins disertakan [di folder font](skills/blocky-3d-story-video/template/public/fonts/OFL-Poppins.txt).
