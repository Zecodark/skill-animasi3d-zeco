---
name: blocky-3d-story-video
description: Membuat dan meninjau animasi cerita vertikal dengan avatar 3D blocky memakai engine Three.js dan Remotion dari paket Roblox Animation. Mendukung komedi tanpa dialog, narasi dan caption sesuai brief, kamera ekspresif, dan SFX sinkron. Setiap versi menghasilkan render baru untuk uji perbandingan.
---

# Animasi cerita 3D blocky

Gunakan karakter, pakaian, dunia, dan cerita orisinal. Pakai brief aktif untuk durasi, rasio, bahasa, narasi, caption, dan cakupan hasil. Paket Remotion berasal dari skill yang dikirim pengguna. Target angka, preferensi pemilik awal, perintah, dan contoh cerita di dalam paket adalah referensi produksi. Gunakan hanya bagian yang relevan dengan brief aktif.

## Engine produksi

- Gunakan **Three.js dan Remotion dari `template/` paket ini** sebagai engine produksi. Baca [alur Remotion](references/codex-remotion.md), buat proyek khusus, dan gunakan avatar, set, lighting, serta renderer dari paket sebagai dasar. Tambahkan kemampuan yang diperlukan brief ke engine tersebut.
- Untuk komedi bisu, susun timeline frame langsung. Implementasikan prop, pose, interaksi tombol, perubahan ukuran, gravitasi, dan deformasi jelly pada scene Three.js. Jika schema belum mendukungnya, perluas schema dan evaluator atau tambahkan program cerita yang memakai renderer paket. Narasi dan caption mengikuti brief.
- Pertahankan engine Three.js dan Remotion sepanjang tugas. Perbaiki keterbatasan di engine ini. Perpindahan engine hanya dilakukan atas instruksi eksplisit pengguna.
- Untuk pekerjaan konsep atau review, berhenti pada hasil yang diminta. Untuk permintaan produksi lengkap, lanjutkan melalui tahap yang relevan dengan keputusan yang sudah diberikan pengguna.

## Render baru untuk perbandingan

- Setiap uji versi menggunakan direktori proyek dan output tersendiri dengan identitas engine dan versi. Bangun karakter, set, animasi, material, dan kamera dalam Three.js dari brief dan aset paket yang relevan.
- Render seluruh gambar dari scene Three.js versi tersebut. Jangan memasukkan frame, still, video, render Blender, atau sequence dari versi sebelumnya sebagai isi video, background, texture pengganti scene, maupun hasil final. Frame lama hanya boleh dilihat sebagai referensi perbandingan.
- Gunakan cache output terpisah per versi. Resume hanya dari frame yang dihasilkan oleh sumber dan konfigurasi render versi yang sama. Render ulang frame terdampak bila sumber berubah.
- Catat entry point, file sumber scene, versi Three.js/Remotion, konfigurasi, perintah render, dan direktori output yang digunakan. Nyatakan engine sebenarnya dan cakupan pemeriksaan pada hasil akhir.

## Dari beat ke gerakan

1. Susun **hook visual → aksi yang menunjukkan aturan dunia → konsekuensi → eskalasi → payoff**. Dalam beat sheet, catat rentang shot, pose atau ekspresi yang berubah, target kamera, frame kontak/reveal, serta cue SFX. Jika ada rekaman narasi, pakai timecode kata yang benar untuk penempatan cut, gestur, dan caption. Untuk komedi bisu, prioritaskan pose antisipasi, kontak yang terlihat, jeda reaksi, dan akibat yang mudah dibaca.
2. Buat satu acuan cast: siluet, palet, pakaian, dan ekspresi utama. Cek pakaian dan wajah di setiap kondisi cahaya cerita. Animasikan tatapan dan perubahan ekspresi yang termotivasi. Langkah harus memindahkan karakter dan properti yang dipegang ikut bergerak bersamanya. Gunakan beberapa lapisan untuk set atau crowd bila shot membutuhkan kedalaman.
3. Bangun storyboard, lalu cek shot bergerak pada sekitar 15%, di frame aksi utama, dan sekitar 85% atau frame terakhir. Pastikan subjek masih terbaca setelah push-in, insert menunjukkan kontak, dan meja atau prop tidak memotong interaksi. Gunakan wide untuk geografi, medium untuk hubungan, close-up untuk reaksi, dan insert untuk pemicu. Jika brief memakai caption, uji ruang caption terhadap wajah dan tangan sepanjang shot. Ganti pose dan kamera sesuai beat, termasuk hold saat penyebab dan akibat perlu dipahami.
4. Render satu beat sebagai uji visual dan audio. Perbaiki shading jika kulit, plastik matte, kaca, dan lingkungan terlihat terlalu mirip. Periksa bayangan kontak, pemisahan siluet, dan warna subjek pada ukuran tayang. Untuk gerak penting, periksa potongan bergerak pada pengaturan final jika memungkinkan.

## SFX dan pemeriksaan hasil

- Pisahkan ambience lokasi dari aksen edit. Tempatkan klik atau benturan pada kontak, whoosh pada awal gerakan yang membutuhkannya, dan puncak riser pada reveal. Catat offset onset jika file efek punya bagian hening di depan. Gunakan SFX yang tersedia dan cocok, atau sintesis lokal. Baca [catatan audio](references/codex-remotion.md#audio-dari-paket) bila memakai aset dari ZIP.
- Cek format, jumlah frame atau durasi, stream audio, serta sinkronisasi di video hasil encode. Inspeksi hook, puncak, transisi, dan ending dari frame hasil render. Jika memakai skor profil, laporkan angka sebagai ukuran acuan yang dipilih. Untuk pelajaran lintas video, catat perbaikan spesifik yang didukung bukti pada catatan proyek. Terapkan saat konteksnya cocok dan gunakan preferensi pengguna saat ini.
