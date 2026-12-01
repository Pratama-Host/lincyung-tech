# Lincyung Tech

**WhatsApp Multi-Device Bot · Open Source**  
Source project: **Komunikasi**  
Maintainer: **Alfredo Philia**

Lincyung Tech merupakan distribusi pengembangan dari source proyek Komunikasi. Proyek ini mempertahankan mesin WhatsApp Multi-Device, plugin, layanan, database, dan integrasi yang masih digunakan.

## Identitas proyek

Metadata publik berada di `src/config/identity.js`. Konfigurasi runtime tetap dipetakan melalui `settings.js` agar plugin yang dipertahankan tetap kompatibel.

## Fitur yang dipertahankan

- WhatsApp group management, moderasi, welcome/left, dan administrasi.
- Broadcast dan pengelolaan pesan.
- AI provider dan integrasi pencarian.
- Downloader dan pemrosesan media.
- Sticker, image/text maker, audio tools, serta Ephoto.
- Game, rich HTML games, clan, dan roleplay.
- Owner tools, premium, pengelolaan plugin, dan cloner.
- WhatsApp Channel.
- Call Engine berbasis Go.
- Communication Center dan Campaign Manager.

Kategori plugin berada di `src/bot/plugins/`. Beberapa layanan umum tetap berada di `src/services/` karena dipakai oleh lebih dari satu fitur.

## Runtime dan dependency

- Runtime utama: Node.js / CommonJS.
- WhatsApp: Baileys Multi-Device melalui `@whiskeysockets/baileys`.
- Penyimpanan: JSON lokal, dengan opsi sinkronisasi MongoDB.
- Call Engine: Go.
- Aset menu default: `assets/media/menu.jpg`.

Jangan mengganti dependency Baileys, fork, commit lockfile, versi Node, startup command, atau pengaturan restart panel hanya untuk merapikan struktur. `package-lock.json` mempertahankan resolusi Baileys dari source asal. Dependency `js-confuser` dihapus karena hanya digunakan oleh kategori Obfuscator yang telah dihapus.

## Menjalankan proyek

Gunakan direktori proyek yang sudah diekstrak pada filesystem server/panel.

```bash
npm install --allow-git=all --no-audit --no-fund
npm start
```

Pada instance yang sudah berjalan stabil, backup dahulu dan pertahankan `data/`, `session/`, `jadibot-session/`, `node_modules/`, environment variables, serta pengaturan panel. Arsip ini tidak menyertakan database runtime aktif dan tidak menyertakan file cookie pribadi. Bila downloader memerlukan cookie, tambahkan file cookie milikmu sendiri sesuai konfigurasi yang digunakan.

Panduan Termux tersedia di [`docs/guides/termux.md`](docs/guides/termux.md).

## Struktur proyek

```text
.
├── assets/
│   └── media/
├── call-engine/
├── data/
├── docs/
│   ├── architecture/
│   ├── guides/
│   └── reference/
├── scripts/
├── src/
│   ├── bot/
│   │   ├── handlers/
│   │   └── plugins/
│   ├── config/
│   ├── core/
│   ├── games/
│   │   └── richgames/
│   ├── handlers/       # compatibility entry points
│   ├── services/
│   └── utils/
├── test/
├── settings.js
└── index.js
```


`src/handlers/` berisi penghubung kompatibilitas untuk pemanggil lama. Implementasi handler berada di `src/bot/handlers/`. Core koneksi tetap berada di `src/core/`.

## Dokumentasi

- [Struktur proyek dan keputusan migrasi](docs/architecture/project-structure.md)
- [Arsitektur koneksi](docs/architecture/connection-invariance.md)
- [Plugin Registry](docs/architecture/plugin-registry.md)
- [Communication Center](docs/architecture/communication-center.md)
- [Persistent Scheduler](docs/architecture/persistent-scheduler.md)
- [Daftar alias command](docs/reference/command-aliases.md)
- [Panduan Termux](docs/guides/termux.md)
- [Panduan kontribusi](CONTRIBUTING.md)

## Pemeriksaan

Jalankan dari root proyek:

```bash
node scripts/verify-connection-invariants.js
node scripts/check-syntax.js
node scripts/check-command-conflicts.js
node scripts/analyze-plugin-inventory.js
node --test test/*.test.js
```

Pemeriksaan tersebut bersifat statis atau menggunakan transport mock. Pemeriksaan ini tidak membuktikan koneksi WhatsApp live, pairing, reconnect, atau semua layanan pihak ketiga.

## Atribusi dan lisensi

Lincyung Tech mencatat Komunikasi sebagai source project. Pertahankan atribusi dan seluruh lisensi pihak ketiga. Rujuk [`LICENSE`](LICENSE) dan [`NOTICE.md`](NOTICE.md) sebelum redistribusi atau menggabungkan kontribusi eksternal.
