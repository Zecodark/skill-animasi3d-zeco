# Handoff Blender dan React/Remotion

Pakai Blender untuk karakter, material, bayangan, pantulan, kamera yang punya parallax, dan efek yang perlu tertutup objek. Pakai React melalui Remotion sebagai editor berbasis frame bila film membutuhkan grafis, UI, caption, beberapa bahasa, compositing layar, atau beberapa versi ekspor. Dengan brief yang meminta Blender saja, lakukan edit di Blender atau encode langsung.

## Kontrak satu timeline

- Catat fps, resolusi, pixel aspect, transform warna, range frame Blender inklusif, dan sumber audio. Selaraskan frame awal film. Pada 30 fps dengan master Blender mulai pada frame 1, frame Blender 279 jatuh pada indeks Remotion 278, yaitu 9,267 detik. Jika ekspor dimulai di frame Blender 250, aksi yang sama berada di indeks media 29. Simpan kedua angka secara eksplisit.
- Atur untuk tiap shot **media**, **frame pertama media**, **frame pertama di film**, dan **durasi**. Buat hard cut dengan sequence bersebelahan. Untuk overlap efek, sediakan handle dari shot A dan B dan tentukan apakah durasi total ikut berubah. Uji frame terakhir A dan frame pertama B, karena range Blender inklusif dan indeks edit Remotion mulai dari nol.
- Pakai PNG/EXR untuk intermediate yang perlu alpha atau compositing ulang. Untuk plate buram yang sudah digrade, video intermediate kualitas tinggi lebih praktis. Bawa efek volumetrik dan grade dasar bersama plate. Uji alpha terhadap latar terang dan gelap bila memakai transparansi. Render layer occluder bila grafis harus masuk di belakang tokoh.
- Jalankan versi Remotion yang terpasang di proyek. Gunakan staticFile() untuk media dalam public, OffthreadVideo atau komponen video yang tersedia untuk plate, dan Sequence untuk timing edit. Buat grafis sebagai fungsi dari frame atau props. Hindari Date.now(), CSS animation menurut jam nyata, dan audio plate yang membuat SFX terdengar dua kali. Selaraskan suara dari WAV atau stem sesuai cue. Jika video hanya butuh mux SFX, encode dari Blender atau FFmpeg sudah memadai.
- Cek hasil di ukuran final. Verifikasi warna kulit dan highlight terhadap plate, frame pembuka dan penutup transisi, sampel kontak, durasi, serta stream audio/video. Bila tool dapat memutar video, lihat transisi penuh juga dalam keadaan mute.

## Ikat overlay ke koordinat Blender bila diperlukan

Pakai [export_screen_track.py](../scripts/export_screen_track.py) ketika efek React mengikuti mata, prop, atau lampu yang bergerak. Buat Empty di titik jangkar dan parent ke rig. Script mengevaluasi kamera aktif pada setiap frame termasuk marker cut.

~~~powershell
blender --background 'project.blend' --python 'scripts/export_screen_track.py' -- --from-frame 250 --to-frame 309 --master-start 1 --object 'Anchor_Button' --output 'public/button-track.json'
~~~

Track memuat indeks film, indeks media lokal, nama kamera, dan posisi x/y yang dinormalisasi dengan origin di kiri atas. Pada plate full frame tanpa crop, kalikan dengan lebar dan tinggi komposisi. Jika ada letterbox, zoom, atau crop, mapping harus mengikuti area gambar. Pilih field indeks sesuai posisi useCurrentFrame(): pada root angkanya waktu film, di dalam Sequence angkanya lokal. Jika satu track meliputi beberapa Sequence, tambahkan offset Sequence untuk mengakses track gabungan, atau ekspor satu track per shot. in_frame memeriksa frustum kamera; geometri penutup tetap perlu layer atau mask tersendiri.

