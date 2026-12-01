# Connection Invariance Contract

## Tujuan

Mempertahankan perilaku koneksi yang telah dibuktikan maintainer berjalan 19 hari tanpa terputus. Rebrand tidak boleh mengubah urutan atau perilaku Pterodactyl → Node.js → Baileys → WhatsApp.

## Area yang dibekukan

Berkas berikut dipertahankan byte-for-byte dari ZIP sumber:

- `index.js` — bootstrap, pemeriksaan dependency, dan compatibility patch Baileys.
- `src/core/bot.js` — auth state, pairing, socket, connection update, reconnect, shutdown, dan event lifecycle.
- `termux-start.sh` — launcher Termux.
- `railway.json` — manifest deploy/start.
- `nixpacks.toml` — fase build/install/start.
- `call-engine/main.go` dan `call-engine/go.mod` — mesin Go pendamping.

`src/core/message.js` memiliki dua perubahan terlokalisasi yang disengaja: blok inisialisasi database CPanel yang hanya digunakan fitur CPanel dihapus, dan import initializer progres dipindahkan dari `services/rpg.js` ke `services/progression.js`. Selain dua perubahan tersebut, isi file harus identik dengan source ZIP. `scripts/verify-connection-invariants.js` menormalkan import baru ke path lama lalu memeriksa checksum terhadap baseline.

Bagian dependency yang dipertahankan:

- `package.json` scripts, `optionalDependencies`, `overrides`, dan `engines` tidak berubah.
- `package.json` dependencies dan root dependency lock tetap sama kecuali `js-confuser` yang dihapus karena hanya digunakan kategori Obfuscator.
- Entri dan resolusi Baileys di `package-lock.json` tetap identik dengan source ZIP.

Perubahan metadata package (`name`, `description`, `author`, `keywords`) tidak mengubah script startup atau dependency koneksi.

## Kontrak perilaku

- Jangan mengganti fork/commit Baileys.
- Jangan mengubah auth state path atau cara penyimpanan session.
- Jangan mengubah metode pairing, environment variable pairing, socket options, reconnect counter/delay, disconnect handling, atau graceful shutdown.
- Jangan mengubah startup command panel, versi runtime panel, restart policy, atau command instalasi dependency pada bagian ini.
- Jangan memindahkan `index.js`, `src/core/bot.js`, atau file auth session.
- Perubahan identitas tidak boleh memanggil `newsletterFollow()` otomatis; informasi channel resmi hanya dipakai oleh fitur tampilan/pengelolaan manual.

## Verifikasi lokal

```bash
node scripts/verify-connection-invariants.js
```

Script memeriksa SHA-256 file yang dibekukan, checksum `src/core/message.js` setelah penghapusan blok CPanel dan pemetaan import progres yang disetujui, serta fingerprint dependency/startup. Script ini statis, tidak membuat koneksi WhatsApp dan tidak memodifikasi file.

## Batas bukti

Checksum membuktikan bahwa file tertentu sama dengan source ZIP, bukan membuktikan jaringan WhatsApp selalu tersedia. Uji runtime harus tetap dilakukan di panel yang sama. ZIP ini tidak memuat export Egg atau konfigurasi aktual Pterodactyl; oleh karena itu Startup Command, image Node, environment, dan restart policy panel harus dipertahankan dari instance yang sudah teruji.

## Kondisi dependency yang diwarisi

Source awal memiliki perbedaan URL Baileys di `package.json` dan `package-lock.json`. Perbedaan ini sengaja tidak diselaraskan dalam rebrand karena mengganti resolusi Baileys berpotensi mengubah perilaku koneksi. Perbaiki hanya dalam pekerjaan terpisah dengan baseline runtime, backup session, dan persetujuan maintainer.
