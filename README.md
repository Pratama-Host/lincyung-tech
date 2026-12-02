# Lincyung Tech

**WhatsApp Multi-Device Bot · Open Source**

Source project: **Komunikasi** · Maintainer: **Alfredo Philia** · Versi: **1.6.3**

Lincyung Tech adalah distribusi pengembangan dari source proyek **Komunikasi**. Proyek ini
mempertahankan mesin WhatsApp Multi-Device, plugin, layanan, database, dan integrasi yang masih
digunakan. Target runtime utama adalah **panel Pterodactyl (Linux / Node.js)**, dijalankan sebagai
proses Node.js persisten dengan koneksi WhatsApp berbasis Baileys Multi-Device.

---

## Daftar isi

- [Ringkasan](#ringkasan)
- [Fitur Utama](#fitur-utama)
- [Arsitektur](#arsitektur)
- [Persyaratan](#persyaratan)
- [Instalasi di Pterodactyl](#instalasi-di-pterodactyl)
- [Menjalankan Bot](#menjalankan-bot)
- [Konfigurasi](#konfigurasi)
- [Penyimpanan Data](#penyimpanan-data)
- [Sistem Plugin](#sistem-plugin)
- [Kategori Command](#kategori-command)
- [Call Engine (Go)](#call-engine-go)
- [Communication Center & Campaign Manager](#communication-center--campaign-manager)
- [Pemeriksaan & Pengujian](#pemeriksaan--pengujian)
- [Struktur Proyek](#struktur-proyek)
- [Dokumentasi](#dokumentasi)
- [Keamanan](#keamanan)
- [Atribusi & Lisensi](#atribusi--lisensi)

---

## Ringkasan

- **Runtime:** Node.js 20+ dengan entrypoint ESM. Modul runtime lama dan dynamic plugin loader dipertahankan dalam batas kompatibilitas CommonJS.
- **WhatsApp:** Baileys Multi-Device melalui paket resmi `@whiskeysockets/baileys` v7 (ESM-only).
- **Model plugin:** setiap fitur adalah file mandiri di `src/bot/plugins/<kategori>/` yang dieksekusi
  dalam proses Node.js saat dimuat. Loader memindai direktori, memvalidasi kontrak plugin, lalu
  mendaftarkan command ke command map.
- **Penyimpanan:** JSON lokal `data/database.json`, dengan sinkronisasi MongoDB opsional yang
  diisolasi **per nomor bot** (`_id: bot_<nomor>`).
- **Call Engine:** proses pendamping berbasis Go untuk streaming audio ke panggilan WhatsApp.
- **Beban command:** **570 file plugin** pada **25 kategori**, **814 aksi logis**, dan
  **2.442 nama command** (kanonis + alias + singkatan).

---

## Fitur Utama

- **Manajemen grup:** moderasi, welcome/left, absen, rules, mute, promote/demote, warn, sewa grup.
- **Broadcast & messaging:** JPM, pushkontak, autojoin, auto-JPM, pengelolaan daftar broadcast.
- **AI & pencarian:** berbagai provider AI, translate, pencarian gambar, berita, lagu, dan media.
- **Downloader & media:** YouTube, TikTok, Instagram, Facebook, Spotify, dan lainnya beserta konversi media.
- **Sticker, maker, ephoto:** pembuat sticker, image/text maker, dan efek Ephoto.
- **Audio tools:** efek audio (bass boost, 8D, nightcore, slowed, robot, dan lain-lain).
- **Game & Rich Game:** bank tebak-tebakan serta 31 game HTML interaktif di `src/games/richgames/`.
- **Primbon, stalker, islami:** kumpulan utilitas informasi dan referensi.
- **Owner tools & premium:** pengelolaan limit, premium, plugin, backup, database, dan diagnostik.
- **WhatsApp Channel, Clan, Inspector, Call.** 
- **Communication Center, Campaign Manager, Persistent Scheduler** (non-AI).

---

## Arsitektur

```text
Panel Pterodactyl (Node.js)
        │
        ▼
   index.js  ──►  src/core/bot.js  ──►  Baileys (WhatsApp MD)
        │                                   │
        │                                   ▼
        │                        src/core/message.js  (dispatcher)
        ▼                                   │
   settings.js                              ▼
   src/config/identity.js        src/core/plugins.js (loader & registry)
                                            │
                                            ▼
                             src/bot/plugins/<kategori>/<fitur>.js
                                            │
                                            ▼
                       src/services/*  ·  src/utils/*  ·  src/core/*
```

Prinsip desain:

1. **Jalur koneksi dibekukan.** `index.js`, `src/core/bot.js`, `src/core/message.js`, dan konfigurasi
   start panel dipertahankan dari source asal agar pairing/reconnect stabil. Lihat
   [`docs/architecture/connection-invariance.md`](docs/architecture/connection-invariance.md).
2. **Satu file satu fitur.** Command, alias, dan handler dideklarasikan di dalam file plugin.
3. **Komponen bersama dipisah.** Layanan yang dipakai lebih dari satu fitur berada di `src/services/`;
   util umum berada di `src/utils/`.

---

## Persyaratan

- **Node.js 18+** (disarankan 20/22 sesuai image panel).
- **npm** dengan dukungan dependency Git (Baileys & libsignal dipasang dari URL Git).
- **ffmpeg** (disarankan) untuk pemrosesan audio/video.
- **Go 1.25+** (opsional) hanya jika ingin mengaktifkan Call Engine.
- Opsional native: `sharp`, `canvas`, `@ffmpeg-installer/ffmpeg`.

> Jangan mengganti dependency Baileys, fork, commit lockfile, versi Node, startup command, atau
> pengaturan restart panel hanya untuk merapikan struktur. `package-lock.json` perlu diperbarui setelah dependency resmi v7 diterapkan dengan menjalankan `npm install`.

---

## Instalasi di Pterodactyl

Proyek diasumsikan sudah diekstrak pada filesystem panel (egg Node.js). Contoh alur:

```bash
# 1. Pasang dependency runtime
npm install --no-audit --no-fund

# 2. (Opsional) Bangun Call Engine Go jika fitur panggilan dipakai
bash scripts/setup-caller.sh
```

Pengaturan panel yang perlu dijaga:

- **Startup command:** `npm start` (setara `node index.js --pairing-code`).
- **Node image:** pertahankan versi yang sudah terbukti stabil pada instance.
- **Environment:** pertahankan variabel environment yang sudah ada (lihat [Konfigurasi](#konfigurasi)).
- **Restart policy:** biarkan seperti konfigurasi instance yang sudah berjalan.

Script `prestart` (`scripts/prestart.cjs`) memeriksa kelengkapan modul dan menjalankan `npm install` otomatis bila ada dependency yang belum terpasang.

---

## Menjalankan Bot

```bash
npm start
```

Pada login pertama, ikuti instruksi **pairing code** (default) atau QR di konsol. Session WhatsApp
disimpan lokal di folder `session/`. Jadibot/clone session disimpan di `jadibot-session/`.

Pada instance yang sudah berjalan stabil, **backup terlebih dahulu** dan pertahankan:

- `data/` (database lokal),
- `session/` dan `jadibot-session/` (login),
- `node_modules/`,
- seluruh environment variable dan pengaturan panel.

Arsip distribusi tidak menyertakan database runtime aktif maupun file cookie pribadi. Jika
downloader memerlukan cookie, tambahkan file cookie milikmu sendiri sesuai konfigurasi yang dipakai.

---

## Konfigurasi

| Lokasi | Isi |
|---|---|
| `src/config/identity.js` | Metadata publik tunggal: nama bot, packname, owner, channel resmi. Jangan menaruh token/kredensial di sini. |
| `settings.js` | Konfigurasi runtime: nomor owner, MongoDB, API, media, pembayaran, pesan respons, dan waktu proses. |
| `.npmrc` | Flag npm (`allow-git=all`, `legacy-peer-deps`, dll). |

### Variabel environment yang didukung

| Variabel | Kegunaan |
|---|---|
| `PAIRING_NUMBER` / `BOT_NUMBER` | Nomor WhatsApp yang dipakai saat pairing. |
| `MONGO_URI` / `MONGODB_URI` | URI MongoDB (menimpa `global.mongoUri`). |
| `MONGO_DB_NAME` | Nama database MongoDB (default `shiki_ai`). |
| `PORT` | Mengaktifkan HTTP health server (untuk platform PaaS). Tidak diperlukan di Pterodactyl. |
| `FFMPEG_PATH` | Menunjuk path ffmpeg kustom. |
| `CALL_BRIDGE_PORT` / `SHIKI_CALL_PORT` | Port bridge Call Engine (default `19842`). |
| `CALL_BRIDGE_TOKEN` / `SHIKI_CALL_TOKEN` | Token otentikasi bridge Call Engine. |

`settings.js` memantau perubahan file dan memuat ulang konfigurasi otomatis saat file disimpan.

---

## Penyimpanan Data

- **Lokal:** `data/database.json` dibuat otomatis pada inisialisasi pertama.
- **MongoDB (opsional):** bila `global.mongoUri`/`MONGO_URI` diisi, data disinkronkan ke koleksi
  tunggal dengan isolasi **per nomor bot** (`_id: bot_<nomor>`). Setiap nomor bot memiliki slotnya
  sendiri sehingga `setmenu`, owner, premium, user, grup, dan pengaturan tidak saling menimpa.
- **Session WhatsApp selalu lokal** (`global.mongoSession = false`); session tidak disimpan ke MongoDB.

Saat memperbarui instance yang berjalan, **jangan menimpa** isi `data/` dengan arsip source.

---

## Sistem Plugin

- **Lokasi:** `src/bot/plugins/<kategori>/<fitur>.js`. Loader memindai direktori secara rekursif
  (file diawali `_` dianggap helper dan tidak didaftarkan sebagai plugin).
- **Kontrak plugin:** setiap plugin mengekspor objek dengan `name`, `commands`, `execute`, dan
  metadata opsional (kategori, deskripsi, manifest, dependency).
- **Tiga nama per aksi:** setiap aksi logis mendeklarasikan **tepat tiga nama** berurutan di array
  `commands` → `[nama kanonis, alias bahasa Indonesia, singkatan]`. Ketiganya dapat dipanggil dan
  memetakan ke handler yang sama.
- **Registry & validasi:** `src/core/plugins.js` memvalidasi ID unik, command inti yang tidak boleh
  ditimpa, dan benturan nama antar plugin. Reload yang gagal mempertahankan registry terakhir yang
  valid.
- **Reload otomatis:** perubahan file `.js` di folder plugin memicu reload (ditunda singkat).
- **Tooling terkait:**
  - `src/utils/plugin-registry.js` — registry read-only.
  - `src/utils/plugin-inspector.js` — inspeksi kontrak & kemampuan.
  - `src/utils/command-aliases.js` — pengelompokan nama command.

Perintah owner terkait: `.plugininfo`, `.pluginhealth`, `.listplugin`, `.addplugin`, `.delplugin`,
`.reloadplugin`.

---

## Kategori Command

| Kategori | File | Kategori | File |
|---|---:|---|---:|
| `owner` | 45 | `fun` | 38 |
| `tools` | 44 | `game` | 36 |
| `group` | 63 | `downloader` | 26 |
| `broadcast` | 36 | `islami` | 25 |
| `menu` | 33 | `primbon` | 25 |
| `ephoto` | 31 | `extras` | 23 |
| `richgame` | 23 | `sticker` | 16 |
| `ai` | 15 | `call` | 13 |
| `maker` | 12 | `search` | 12 |
| `setup` | 11 | `am` | 10 |
| `clan` | 10 | `stalk` | 9 |
| `audio` | 8 | `inspector` | 4 |
| `channel` | 2 | | |

Daftar lengkap nama command (kanonis + alias + singkatan) terdapat di
[`docs/reference/command-aliases.md`](docs/reference/command-aliases.md). Perintah `.allmenu` /
`.menu` menampilkan daftar fitur dari dalam WhatsApp.

---

## Call Engine (Go)

- Sumber Go berada di `call-engine/` (`main.go`, `go.mod`, Go 1.25).
- Binary dibangun tanpa root melalui `scripts/setup-caller.sh` (mendukung Linux VPS, panel
  Pterodactyl, maupun lingkungan container). Skrip mengarahkan `TMPDIR`/`GOTMPDIR` ke `tmp/` agar
  tidak terkena limit tmpfs container.
- Bridge dijalankan/dikelola oleh `src/services/call-engine.js`, dengan port & token dari variabel
  environment `CALL_BRIDGE_PORT`/`CALL_BRIDGE_TOKEN` (lihat [Konfigurasi](#konfigurasi)).
- Command terkait ada di kategori `call/`.

---

## Communication Center & Campaign Manager

- **Communication Center** — penerima dapat opt-in/opt-out lewat chat pribadi; owner mengelola
  template dan preview pesan.
- **Campaign Manager** — draft, konfirmasi eksplisit, snapshot maksimal 100 penerima opt-in, jeda
  bertahap, pause/resume/cancel, serta hasil per penerima. Recovery setelah restart aman: tidak ada
  auto-resume; attempt yang belum jelas ditandai `uncertain` dan tidak dikirim ulang.
- **Persistent Scheduler** — penjadwalan kampanye persisten dengan IANA timezone eksplisit, validasi
  waktu lokal/kalender/DST, dan penantian koneksi bot utama.

Detail: [`docs/architecture/communication-center.md`](docs/architecture/communication-center.md)
dan [`docs/architecture/persistent-scheduler.md`](docs/architecture/persistent-scheduler.md).

---

## Pemeriksaan & Pengujian

Jalankan dari root proyek:

```bash
node scripts/verify-connection-invariants.js   # integritas file/jalur koneksi yang dibekukan
node scripts/check-syntax.js                   # sintaks JS/ESM
node scripts/check-command-conflicts.js        # benturan nama command
node scripts/audit-command-aliases.js          # audit tiga nama per aksi
node scripts/analyze-plugin-inventory.js       # inventaris plugin & sinyal kemampuan
node --test test/*.test.js                     # unit test
```

Workflow CI (`.github/workflows/quality.yml`) menjalankan pemeriksaan di atas pada Node 18/20/22,
membangkitkan ulang peta alias, dan menghasilkan ZIP source sebagai artefak.

> Pemeriksaan tersebut bersifat statis atau memakai transport mock. Pemeriksaan ini **tidak**
> membuktikan koneksi WhatsApp live, pairing, reconnect, atau keberhasilan layanan pihak ketiga.

---

## Struktur Proyek

```text
.
├── assets/media/          # media menu (menu.jpg, menu.ogg)
├── call-engine/           # sumber Call Engine Go
├── data/                  # database runtime lokal (tidak disertakan dalam arsip)
├── docs/
│   ├── architecture/      # arsitektur & kontrak
│   └── reference/         # peta command (generated)
├── scripts/               # skrip pemeriksaan, build caller, dsb.
├── src/
│   ├── bot/
│   │   ├── handlers/      # implementasi handler pesan/command/menu
│   │   └── plugins/       # fitur bot per kategori
│   ├── config/            # identitas proyek
│   ├── core/              # lifecycle, pesan, database, session, loader plugin
│   ├── games/richgames/   # 31 game HTML interaktif
│   ├── handlers/          # entry point kompatibilitas untuk pemanggil lama
│   ├── services/          # layanan bersama (termasuk scrapers/*.mjs)
│   └── utils/             # fungsi pembantu umum
├── test/                  # unit test (CommonJS scope)
├── settings.cjs           # konfigurasi runtime (CommonJS)
├── index.cjs              # adapter runtime CommonJS
└── index.js               # entry point ESM
```

`src/handlers/` menyediakan penghubung kompatibilitas untuk pemanggil lama; implementasi handler
berada di `src/bot/handlers/`, sedangkan core koneksi tetap di `src/core/`.

---

## Dokumentasi

- [Struktur proyek dan keputusan pemeliharaan](docs/architecture/project-structure.md)
- [Arsitektur koneksi](docs/architecture/connection-invariance.md)
- [Plugin Registry](docs/architecture/plugin-registry.md)
- [Communication Center](docs/architecture/communication-center.md)
- [Persistent Scheduler](docs/architecture/persistent-scheduler.md)
- [Peta command](docs/reference/command-aliases.md)
- [Panduan kontribusi](CONTRIBUTING.md)

---

## Keamanan

- Jangan menaruh token, API key, password, atau kredensial panel di `src/config/identity.js`.
- File cookie downloader dan file environment (`.env`) tidak boleh di-commit atau didistribusikan.
- Session login WA bersifat pribadi; jangan bagikan folder `session/`/`jadibot-session/`.
- Plugin dieksekusi dalam proses Node.js saat `require()`. Pemeriksaan sintaks bukan sandbox —
  hanya pasang plugin dari sumber tepercaya.

---

## Atribusi & Lisensi

Lincyung Tech mencatat **Komunikasi** sebagai source project. Pertahankan atribusi dan seluruh
lisensi pihak ketiga. Rujuk [`LICENSE`](LICENSE) dan [`NOTICE.md`](NOTICE.md) sebelum redistribusi
atau menggabungkan kontribusi eksternal.


## Migrasi ESM dan Baileys v7

Root project memakai ESM dan Node.js 20+, dengan entrypoint `index.js`. Adapter `index.cjs` serta `src/package.json` mempertahankan CommonJS untuk runtime lama dan loader plugin yang masih mengandalkan `require()`. Karena itu, migrasi ini adalah ESM-first dengan batas kompatibilitas yang dinyatakan secara eksplisit, bukan konversi massal seluruh plugin.

Baileys memakai rilis resmi `@whiskeysockets/baileys@7.0.0`. Adapter store, perubahan protobuf, dan event LID v7 berada di `src/core/`. Jalankan `npm install` setelah menarik perubahan untuk memperbarui `package-lock.json`, lalu `npm run check:baileys` untuk menguji ekspor ESM Baileys v7 yang benar-benar terpasang.

URI MongoDB dibaca dari environment variable `MONGO_URI`; set variabel itu pada environment deployment untuk mempertahankan mode MongoDB Cloud. Bila kosong, bot memberi peringatan dan memakai database lokal JSON. Jangan menyimpan kredensial database di repository. Kredensial yang pernah ada di riwayat publik harus dirotasi secara terpisah.
