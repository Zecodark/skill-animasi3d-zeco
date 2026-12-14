# Shading dan lighting untuk animasi 3D blocky

Gunakan bentuk sederhana dengan volume yang terbaca. Pertahankan bidang utama pada kepala, badan, dan properti. Highlight di sudut, bayangan kontak, serta perbedaan pantulan antarmaterial memberi bentuk pada aset saat kamera bergerak. Terapkan langkah ini setelah blocking. Untuk animatik cepat, cukup kunci arah cahaya, palet, dan keterbacaan subjek.

## Kunci tampilan lewat kamera

1. Pilih satu frame acuan per kondisi cahaya, misalnya siang terbuka, interior malam, atau badai. Mulai dengan **key** yang mempunyai arah dan motivasi jelas dari matahari, jendela, atau lampu. Tambahkan **fill** seperlunya sampai ekspresi terbaca sambil mempertahankan bidang gelap. Gunakan pantulan dari langit atau area light besar untuk fill. Tambahkan **rim** atau cahaya belakang hanya jika tepi siluet perlu dipisahkan. Jika gambar terlihat pucat atau rata, kurangi fill dan periksa arah key sebelum mengubah exposure atau saturasi.
2. Tempatkan bayangan kontak pada momen yang terlihat kamera, seperti sepatu di pijakan, tangan di properti, kepala di bantal, atau prop di atas meja. Jika kontak tampak melayang, periksa celah geometri serta arah, ukuran, dan pengaturan bayangan sumber cahayanya. Untuk gerak atau kamera yang berganti, cek lebar dan arah bayangan pada frame sesudah cut. Di luar ruangan, beri pemisahan FG/MG/BG lewat gradasi langit, perbedaan warna dan nilai terang, serta haze lembut searah jarak. Kurangi kontras latar jauh dengan perspektif atmosferis atau fog lokal yang ringan saat perlu.
3. Kunci View Transform dan exposure untuk satu kondisi cahaya. **AgX** adalah titik awal untuk roll-off highlight, terutama di luar ruangan. Nilai palet dari render kamera dengan exposure netral terlebih dulu. Saat menetapkan `Base Color` dari kode untuk palet hex sRGB, konversi sekali ke nilai scene-linear. Uji setelah encode terutama pada putih, kulit, warna aksen, dan bagian bayangan. Hindari menaikkan exposure seluruh scene untuk masalah yang hanya ada pada wajah atau satu prop.

## Bedakan material melalui respons cahaya

- **Kulit dan kain.** Gunakan Principled dengan metallic 0 dan roughness berbeda antara kulit, kain, dan bagian karet. Sebagai titik awal, kulit sekitar .45–.65 dan kain matte sekitar .65–.9. Gunakan variasi mikro halus hanya pada jarak kamera yang memperlihatkannya. Pertahankan wajah dan mata bebas dari noise yang mengalihkan perhatian.
- **Cat, logam, kaca, dan air.** Cat kendaraan tetap dominan dielektrik dengan highlight yang terasa lebih rapat daripada kain. Uji roughness sekitar .25–.45 dan coat secukupnya. Pakai metallic tinggi pada logam terbuka yang punya sesuatu untuk dipantulkan. Kaca butuh refleksi langit atau bentuk sumber cahaya yang terbaca, dan air butuh pantulan serta perubahan roughness atau normal yang skalanya sesuai. Kaca bergaya dengan refleksi yang dimodelkan bisa cukup untuk shot singkat. Jika transparansi, refleksi atau geometri bertumpuk jadi pusat shot, bandingkan Eevee dan Cycles pada satu frame dan pilih dari hasil yang terlihat.
- **Tepi dan normal.** Bevel kecil dengan skala objek yang benar memberi ruang untuk highlight. Jaga bidang besar karakter tetap rata melalui pengaturan smoothing dan normal yang sesuai. Periksa area lipatan, sudut kepala, kaca yang berimpit dengan bodi, dan tepi berbahan glossy. Untuk detail prosedural, nilai bump dan pola pada ukuran output supaya tekstur tipis tidak berkilau atau merayap antarframe.

## Pemeriksaan sebelum render penuh

Render still dari shot terlebar, shot yang paling dekat dengan ekspresi, serta momen yang paling sulit secara teknis, misalnya aksi di bawah bayangan, material transparan, atau perubahan cahaya. Gabungkan pilihan jika satu frame mencakup beberapa kondisi. Untuk perubahan look yang signifikan, bandingkan pada frame dan kamera yang sama.

| Gejala di render | Periksa dan sesuaikan |
| --- | --- |
| Kepala, badan, dan set terlihat rata | Pisahkan arah key dan rim. Turunkan fill sampai ada bentuk sambil menjaga mata dan mulut terbaca. |
| Semua benda terlihat berbahan sama | Bandingkan ukuran dan ketajaman highlight. Perbaiki roughness, coat, bevel, atau sumber pantulan pada material yang terlihat kamera. |
| Tokoh menyatu dengan langit atau set | Cek siluet pada thumbnail dan dalam grayscale. Ubah nilai terang atau posisi cahaya di sekitar subjek dan kurangi kontras latar jauh bila perlu. |
| Pinggiran berkilau, bayangan berkedip, atau refleksi melompat | Render rentang pendek pada kualitas final. Cek sampling, ukuran detail, material bertumpuk, dan perubahan cahaya antarkeyframe. |

Lanjutkan ke render penuh setelah wajah dan aksi terbaca pada ukuran tayang, highlight menunjukkan perbedaan bahan, dan transisi mempertahankan karakter cahaya yang diinginkan. Terapkan koreksi yang sama pada shot yang berbagi kondisi cahaya, kemudian cek kembali satu momen dekat cut. Periksa ulang frame dari MP4 akhir untuk detail bayangan dan warna aksen.

## Glow, berkas, dan materi yang berubah

1. Buat **sumber** yang terlihat, lalu lampu yang benar-benar mengenai permukaan sekitar. Emission bisa membuat inti terang, sedangkan area atau spot light membuat cahaya terlihat di wajah, kusen, lantai, dan prop. Samakan warna dan arah keduanya. Cek frame dengan efek dimatikan.
2. Untuk **halo**, ambil kontribusi highlight terpilih di compositor Blender melalui Glare dengan Fog Glow, idealnya melalui layer atau mask sumber jika benda lain ikut bercahaya. Uji di exposure output. Pertahankan inti, alis, pupil, dan gigi agar tidak tersapu halo. Untuk **berkas yang punya kedalaman**, pakai spot dan volume lokal atau geometri kerucut lembut yang diuji dari kamera serta di depan/belakang objek. Hindari satu kabut global saat cahaya seharusnya hanya berada di jendela, portal, atau panggung kecil.
3. Pisahkan **specular**, pantulan, pola cahaya di permukaan, dan riak dari glow. Untuk kolam, kunci garis ubin dan lihat apakah pola cahaya tetap berada pada bidang yang benar saat kamera bergeser. Untuk jelly, pertahankan warna dasar benda, gerakkan highlight dengan perubahan bentuk, dan uji roughness/transmission secara selektif.
4. Dalam perpindahan siang, hujan, atau malam, pertahankan landmark dan ubah respons cahaya lingkungan serta warna bayangan. Lampu lokal dapat tetap memberi titik orientasi. Naikkan efek mengikuti penyebab dan beri jeda melihat akibatnya. Periksa satu potongan bergerak pada exposure terkunci untuk flicker, temporal noise, atau bloom yang memutihkan bagian muka.

Efek yang perlu berinteraksi dengan geometri selesai di Blender. Aksen layar seperti spark overlay, kartu peraturan, atau cut flash dapat dirakit di React/Remotion bila brief membutuhkannya. Kunci tingkat glow pada output yang sudah melalui view transform. Bandingkan frame sebelum menambahkan glow kedua pada sumber yang sama.
