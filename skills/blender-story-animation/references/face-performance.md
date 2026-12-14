# Wajah dan ekspresi avatar blocky

Targetnya kepala berbidang lebar dengan sudut lunak. Fitur muka terbaca dari ukuran ponsel melalui bentuk grafis, sedangkan volume datang dari bevel kepala, arah cahaya, dan rumpun rambut.

## Bangun satu identitas yang bisa berakting

- Untuk gaya muka cetak mainan, gunakan **satu decal 2D rata** pada bidang depan kepala. Gambar alis, mata, pupil, kilau mata, mulut, gigi, pipi, dan kerutan sebagai grafis pada bidang yang sama. Pakai satu quad tanpa ketebalan yang diparent ke kepala, atau campurkan atlas langsung ke Base Color kepala lewat UV. Kepala dan rambut tetap 3D. Jika partikel air mata melayang dibutuhkan cerita, buat layer FX terpisah.
- Letakkan decal di bagian datar, di dalam batas bevel. Geser sangat tipis sepanjang normal untuk mencegah z-fighting. Jika tepi quad terlihat, campur alpha atlas dengan Base Color kulit memakai roughness dan normal setara, atau pakai UV kepala agar pencahayaan sama persis. Tepi mulut, mata, dan alis tidak perlu bevel, relief, bola mata, bayangan terpisah, atau highlight 3D. Uji dari tiga perempat. Bentuk harus memendek bersama bidang muka ketika kepala berputar dan tetap menempel saat render.
- Buat pose sebagai tile dalam satu atlas. Ganti tile dengan keyframe konstan pada offset UV, atau animasikan kelopak/pupil dengan mask grafis 2D pada bidang yang sama. Kontrol yang paling berguna adalah bukaan mata, tatapan, sudut alis, dan bentuk mulut. Gunakan UV, posisi, serta skala dasar yang sama pada semua tile. Beri padding antar-tile dan cek puluhan frame dari kamera agar swap tidak menyebabkan posisi muka melompat.
- Posisikan rumpun rambut dalam beberapa arah dengan ujung dan highlight berbeda. Sisakan ruang untuk alis saat pose ekstrem. Dahi dan mata perlu terbaca dari kamera rendah, tinggi, dan tiga perempat. Beri tiap karakter ciri sendiri dari bentuk rambut, proporsi fitur, dan pose istirahat.

| Keadaan | Mata dan alis | Mulut dan gerak |
| --- | --- | --- |
| Netral atau penasaran | Mata bulat atau oval dengan pupil fokus, satu alis bisa naik | Senyum kecil, kepala miring, jeda sebelum meraih |
| Jahil atau percaya diri | Kelopak turun, alis asimetris, tatapan menyamping | Senyum miring dengan garis putih kecil, dagu sedikit naik |
| Kaget atau panik | Mata membesar, pupil mengecil, alis terangkat | Mulut O atau terbuka lebar, kepala mundur, bahu terangkat |
| Marah atau ngotot | Alis miring ke dalam, kelopak menyempit, tatapan terkunci | Gigi rapat atau mulut asimetris, badan condong ke tujuan |
| Sedih atau lelah | Ujung alis bagian dalam naik, kelopak berat | Mulut turun, bahu jatuh. Air mata berupa aksen bila diperlukan |
| Tertawa atau lega | Mata jadi busur tertutup atau kembali lunak | Senyum lebar dengan gigi/lidah terbaca, pose melepas tegang |

Untuk komedi bisu pakai perubahan **tatapan â†’ antisipasi â†’ kontak â†’ reaksi â†’ tahan â†’ pemulihan** sesuai beat. Tahan pose puncak beberapa frame jika cut terlalu cepat untuk dibaca. Geser blink dari titik reaksi penting. Pada shot berdua, uji garis tatap dan giliran reaksi. Narasi dan lip-sync mengikuti brief pengguna.

Untuk QC, periksa siluet samping, decal tanpa ketebalan, dan close-up tiga perempat. Buka satu pose di viewport dengan lighting netral dan bandingkan bentuk grafis yang sama di render malam. Cek dari kamera pada frame sebelum aksi, saat puncak, dan sesudahnya. Bandingkan pose yang sama dalam siang, bayangan, atau malam bila adegan membutuhkannya. Sebelum meneruskan, pastikan alis tidak hilang di bawah poni, ekspresi terbaca tanpa audio, dan exposure ataupun glow tidak menghapus pupil.
