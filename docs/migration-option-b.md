# Laporan Migrasi Lincyung Tech — Option B

## Ruang lingkup commit ini

- Memindahkan 31 berkas HTML permainan dari `assets/richgames/` ke `src/games/richgames/` tanpa mengubah isi masing-masing berkas.
- Memperbarui resolver aset lokal di `src/services/rich-message.js` agar membaca direktori baru.
- Memperbarui gambaran struktur proyek pada README.

## Validasi

- Setiap berkas game dipindahkan dengan mempertahankan Git blob SHA yang sama; konten game tidak ditulis ulang.
- Perubahan runtime hanya pada lokasi direktori game lokal.
- Belum menjalankan test runtime / integrasi WhatsApp. Verifikasi build dan pengujian lanjutan tetap diperlukan sebelum merge.

## Catatan keselamatan

- Direktori data, session, konfigurasi runtime, database, dan kredensial tidak disentuh pada commit ini.
- Penghapusan XP/progression dan Cloner/Jadibot merupakan tahap terpisah karena implementasinya saling terkait dengan inisialisasi user, command dispatcher, scheduler, session cleanup, dan context database.
