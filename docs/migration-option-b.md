# Laporan Migrasi Lincyung Tech — Option B

## Perubahan yang diterapkan

- 31 game HTML dipindahkan ke `src/games/richgames/` dengan blob konten identik; resolver dan pemetaan auto-updater telah diperbarui.
- Seluruh 16 plugin Cloner dihapus, bersama menu Cloner dan notifikasi level-up.
- Handler Jadibot diganti facade kompatibilitas nonaktif karena bootstrap koneksi utama yang dibekukan masih mengimpor modul tersebut. Facade tidak membuat socket, pairing, atau sesi clone.
- Jalur dispatcher XP otomatis, tampilan EXP/level, notifikasi level-up, dan mesin reward progression dihapus. Import initializer lama tetap kompatibel untuk data ekonomi/inventaris RPG; initializer membersihkan field EXP/level/role lama tanpa menghapus saldo atau inventaris.
- Scheduler dan bootstrap utama yang termasuk connection invariants tidak dimodifikasi.
- Data database lama dan direktori session lama tidak dihapus secara fisik.

## Validasi

- File JavaScript yang diubah lolos pemeriksaan sintaks statis sebelum commit.
- GitHub Actions sebelumnya lulus pada Node.js 18, 20, dan 22 untuk migrasi game.
- CI untuk commit ini harus selesai sebelum perubahan dianggap lolos.
- Tidak ada koneksi WhatsApp produksi yang dibuka; runtime production belum diuji dari lingkungan ini.
- Audit statis tingkat berkas menemukan 122 deklarasi dengan tepat tiga command, 444 berkas yang jumlahnya berbeda, dan 3 deklarasi terhitung saat runtime. Angka ini bukan pelanggaran per-aksi: beberapa plugin menggabungkan banyak aksi berbeda dalam satu file (misalnya roleplay, clan, sound, dan utilitas). Standarisasi tepat tiga alias per aksi logis masih terbuka karena perlu memetakan dan memisahkan grup command satu per satu; pemotongan otomatis akan menghapus fitur.

## Batas perubahan

- Tidak mengubah autentikasi, sesi utama, koneksi Baileys, database utama, atau kredensial.
- Tidak merge ke `main`.
