# SFX dan sinkronisasi

Susun cue setelah frame aksi ditentukan. Catat sumber suara, perspektif, durasi, dan hubungan dengan VO. Pisahkan ambience, efek, dan VO supaya volume dapat diubah tanpa membuat ulang animasi. Sebagai contoh, letakkan splash pada kontak air, whoosh mulai sebelum puncak gerak, dan tick saat nilai berganti. Untuk aset eksternal, dengarkan file dan ukur offset peak sebelum menempatkan strip. Sisakan hening agar reveal horor atau pukulan komedi terasa jelas.

## Buat stem lokal

`scripts/render_sfx.py` membaca cue sheet JSON dan menghasilkan WAV mono 48 kHz, 16 bit, sepanjang timeline tanpa dependensi selain Python 3. Masukkan ambience seperti `wind` atau `rain` sebagai cue berdurasi lebih panjang. Generator cocok untuk suara bergaya dan animatik. Cek hasilnya sebelum render final.

```json
{
  "fps": 30,
  "start_frame": 1,
  "end_frame": 150,
  "seed": 14,
  "cues": [
    {"kind": "wind", "frame": 1, "duration": 5, "gain_db": -24},
    {"kind": "whoosh", "frame": 44, "duration": 0.42, "gain_db": -12},
    {"kind": "splash", "frame": 56, "duration": 0.68, "gain_db": -8},
    {"kind": "tick", "frame": 99, "gain_db": -14}
  ]
}
```

```sh
python <skill>/scripts/render_sfx.py cues.json sfx.wav
```

`frame` adalah frame masuk bunyi pada timeline Blender. Rentang master inklusif dan awal WAV berimpit dengan `start_frame`. Cue di ujung timeline dipotong dengan fade pendek. `fps` menerima angka atau pecahan seperti `"30000/1001"`. Pilihan efek: `tick`, `footstep`, `impact`, `splash`, `whoosh`, `riser`, `wind`, dan `rain`. `duration` dalam detik dapat dihilangkan untuk memakai durasi baku. `gain_db` bersifat relatif terhadap keluaran sintetis. Skrip menurunkan gain seluruh stem bila gabungan cue melampaui batas peak.

## Gunakan detail akustik yang lebih spesifik

Pakai file pengguna atau pustaka berlisensi. Jika integrasi yang tersedia benar-benar mendukung generasi SFX, buat cue per peristiwa dengan kata yang menjelaskan sumber, permukaan, jarak, karakter onset, durasi, dan tail. Contoh prompt: `One close small splash as a clothed character lands feet-first in a tiled pool, immediate hit, light droplets, short decay, no speech or music`. Periksa skema tool dan cakupan biaya. Jika memakai ElevenLabs, ikuti skill `sound-effects` yang tersedia dan cek dukungan tool atau SDK untuk endpoint SFX. Simpan file yang dipilih dan gunakan jalur lokalnya saat memasang strip Blender.

Mulai dengan VO terdengar jelas pada volume rendah, lalu atur ambience, cue kontak, dan aksen. Gunakan fade pendek pada pergantian ambience dan jaga ruang peak pada master setelah semua track digabung. Ukur sinkronisasi saat playback, termasuk pemutaran ulang dua cut yang berbagi aksi dan pemeriksaan audio di MP4 hasil encode.
