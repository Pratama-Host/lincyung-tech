# Struktur Proyek dan Batas Pemeliharaan

## Struktur utama

```text
src/
├── bot/
│   ├── handlers/   # implementasi handler pesan dan command
│   └── plugins/    # fitur bot berdasarkan kategori
├── config/         # identitas proyek
├── core/           # lifecycle bot, pesan, database, session, plugin loader
├── handlers/       # entry point kompatibilitas untuk pemanggil lama
├── services/       # layanan yang digunakan satu atau beberapa fitur
└── utils/          # fungsi pembantu umum
```

Folder tingkat root `assets/`, `data/`, `call-engine/`, `scripts/`, `test/`, dan `docs/` tetap memiliki fungsi masing-masing. Lokasi database, session, temporary files, dan Call Engine tidak dipindahkan dalam restrukturisasi ini.

## Keputusan penghapusan fitur

Kategori plugin berikut dihapus beserta command/menu dan implementasi yang eksklusif untuknya:

- `anime/`
- `cpanel/`
- `jadibot/`
- `obfuscator/`
- `rpg/`
- `store/`
- `vercel/`

Menu khusus untuk kategori tersebut juga dihapus. Fitur Anime mandiri yang berada di kategori lain (Anime Search, Waifu, Tebak Anime, Cek Wibu/Otaku, dan Brat Anime) ikut dihapus beserta entri menu/renderer khususnya. Game Isekai RPG mandiri pada kategori Rich Game juga dihapus; game Rich Game lainnya tetap dipertahankan. `js-confuser` dan dependensi transitif yang hanya digunakan Obfuscator dikeluarkan dari manifest/lockfile.

## Komponen bersama yang dipertahankan

Penghapusan dilakukan berdasarkan pemakaian, bukan berdasarkan nama. Komponen berikut sengaja dipertahankan karena masih digunakan fitur lain:

- `src/services/progression.js` berisi hanya inisialisasi data pengguna serta mekanisme XP/level dan kartu progres yang masih dipakai command umum, game, dan pengelolaan resource oleh owner. Aksi RPG eksklusif yang hanya dipakai kategori RPG telah dibuang.
- `src/bot/handlers/jadibot.js` tetap dipakai oleh subsistem Cloner untuk pengelolaan sesi/clone. Kategori plugin command `jadibot/` telah dihapus; handler bersama tetap dipertahankan.
- `global.db.store` tetap dipertahankan sebagai namespace data bersama yang digunakan fitur non-Store. Plugin katalog/toko, service QRIS Store, dan aset QRIS lokal khusus Store dihapus.
- `global.cpanelEmail.defaultEmail` tetap dipakai sebagai fallback email pada profil/blog owner. Nama properti lama dipertahankan agar pemanggil tidak berubah; fitur CPanel/Pterodactyl provisioning, service CPanel, dan bootstrap DB CPanel dihapus.
- Infrastruktur Pterodactyl sebagai lingkungan hosting/deployment tidak sama dengan fitur plugin CPanel dan tidak dihapus.

## Kompatibilitas path

`src/core/plugins.js` memuat plugin dari `src/bot/plugins/`. Nama kategori dan nama file plugin yang dipertahankan tidak berubah sehingga ID logis berbasis `kategori/nama-file` tetap stabil.

`src/handlers/` menyediakan entry point kecil yang meneruskan ke implementasi di `src/bot/handlers/`, untuk mempertahankan import lama dari core. Plugin manager menampilkan path baru dan masih menerima input path lama maupun path baru. Updater menerjemahkan path source upstream lama (`src/plugins/` dan `src/handlers/`) ke lokasi baru, melewati kategori yang dihapus, dan tidak menimpa lockfile lokal.

## Aturan perubahan selanjutnya

1. Hapus implementasi hanya jika tidak digunakan fitur lain.
2. Sebelum menghapus service, helper, data, atau asset, cari semua pemakai statis dan periksa akses dinamis.
3. Jangan mengubah kontrak plugin (kategori/nama file, `commands`, `execute`, urutan loader) tanpa audit tersendiri.
4. Jalankan syntax check, command conflict audit, plugin inventory, invariants, dan unit tests setelah perubahan.
5. Pengujian statis/unit tidak menggantikan uji live pairing, reconnect, database, dan integrasi eksternal.

## Hasil validasi migrasi

Pemeriksaan setelah pemindahan dan penghapusan pada ZIP hasil:

- 752 file proyek tersisa (tidak termasuk file ZIP hasil itu sendiri).
- 27 kategori plugin tersisa, dengan 602 file JavaScript fisik termasuk helper dan 590 kandidat yang dipindai loader.
- 1.699 command unik; tidak ditemukan konflik command.
- Inventory plugin memeriksa 590 kandidat: 583 file memiliki deklarasi command literal, tiga memakai deklarasi dinamis, dan empat tidak memiliki deklarasi command statis.
- 593 file plugin yang dipertahankan identik setelah perubahan path relatif dinormalisasi. Sembilan file lain hanya memuat penghapusan fitur lintas kategori atau penyesuaian path plugin manager/cloner yang dijelaskan dalam riwayat migrasi.
- 692 file JavaScript/ESM lolos pemeriksaan sintaks (677 JS/CJS dan 15 ESM).
- Unit test: 35 dari 35 lulus, termasuk dua pengujian untuk layanan progression yang dipertahankan.
- 455 import relatif statis diperiksa. Dua path yang tidak terselesaikan adalah referensi template ekspor di `cloner/backupclone.js`; dua referensi yang sama juga tidak terselesaikan pada ZIP sumber karena targetnya dibuat di dalam hasil ekspor clone. Tidak muncul path tak terselesaikan baru akibat pemindahan.
- Pemeriksaan invariant koneksi lulus: tujuh file runtime/panel beku sama byte-for-byte; `src/core/message.js` cocok dengan baseline setelah hanya bootstrap CPanel eksklusif dihapus dan import layanan progression dipetakan ke file baru; kontrak script package, dependency runtime, dan resolusi Baileys tetap.
- `data/cookies.txt` tidak disertakan dalam arsip hasil dan telah ditambahkan ke aturan ignore.

Pemeriksaan di atas tidak menjalankan pairing, menghubungkan WhatsApp, membuat sesi clone, atau memanggil API pihak ketiga. Karena itu, hasil ini mendukung kompatibilitas statis dan unit test, tetapi bukan klaim bahwa semua integrasi eksternal telah diuji live.
