# Lincyung-Tech Migration Report — Stage 4

## Scope

- Repository: Pratama-Host/lincyung-tech
- Branch: main
- Baseline commit (sebelum Stage 4): c1b70b48c8a45b356c594679d2dfd89646fd68ae
- Implementation commit: d2d030b205222f753841155c7b3603de1aa57cbc
- Contract: tepat tiga alias unik huruf kecil tanpa spasi per aksi logis.

## Ringkasan perubahan

- Generator alias terpusat (tepat tiga alias per aksi logis) pada `src/utils/command-aliases.js` (`commandGroups`, `buildAliasPlan`, `expandCommands`).
- Perencana alias global `buildAliasPlan()` memakai pengetahuan seluruh nama command asli + seluruh alias yang telah dibagikan sehingga setiap alias dijamin unik dan tidak menimpa command asli aksi lain (anti-shadow).
- Alias didaftarkan sebagai command yang dapat di-dispatch pada `src/core/plugins.js` (`validCommandsSet`, `commandMap`, `activeResolveMap`) tanpa menghapus fungsi bersama; nama command asli tetap terdaftar sebagai nama kompatibilitas.
- `resolveCommandAlias()` dipakai di `src/bot/handlers/command.js` sehingga alias dipetakan ke command kanonis sebelum pemeriksaan limit/permission/disabled/cooldown/custom-react.
- `scripts/check-command-conflicts.js` memakai perencana global yang sama dan mendeteksi benturan alias↔alias maupun alias↔command-asli aksi lain (shadow).
- `scripts/audit-command-aliases.js` dan `scripts/export-command-alias-map.js` memakai perencana global yang sama agar peta alias identik dengan yang didaftarkan runtime.
- Unit test prekondisi global `test/command-alias-global.test.js` memakai perencana global yang sama.
- `docs/reference/command-aliases.md` dan laporan ini dibangkitkan ulang.

## File yang dimodifikasi

- src/utils/command-aliases.js
- src/core/plugins.js
- src/bot/handlers/command.js
- scripts/check-command-conflicts.js
- scripts/audit-command-aliases.js
- scripts/export-command-alias-map.js
- test/command-alias-global.test.js
- docs/reference/command-aliases.md (generated)
- Lincyung-Tech-Migration-Report.md (generated)

## Perbandingan baseline vs hasil akhir

| Metrik | Baseline (c1b70b4) | Hasil akhir |
|---|---|---|
| Berkas plugin | 570 | 570 |
| Aksi logis | tidak dilacak | 810 |
| Command aktif (asli ∪ alias) | 1464 (asli) | 2989 |
| Alias terstandar | 0 | 2430 |
| Benturan command global | 0 | 0 |

## Dispatch/command yang dipertahankan apa adanya

Perilaku dispatch tidak diubah; catatan transparansi untuk berkas non-literal:

- Berkas tanpa deklarasi command statis (4): src/bot/plugins/downloader/setytcookies.js, src/bot/plugins/downloader/ytdlp.js, src/bot/plugins/downloader/ytdlpsetup.js, src/bot/plugins/downloader/ytmp4.js — tidak dibuatkan alias baru; dispatch tetap seperti semula.
- Berkas dengan deklarasi dinamis (3): src/bot/plugins/audio/audio-fx-extra.js (object-keys), src/bot/plugins/maker/elsyaa-canvas-suite.js (computed-list), src/bot/plugins/richgame/elsyaa-richgames.js (object-keys) — alias hanya diturunkan dari key yang berhasil diekstrak; sisa key dinamis dibiarkan apa adanya.
- Nama command asli (legacy) seluruh plugin tetap terdaftar sebagai nama kompatibilitas dan men-dispatch ke handler yang sama persis.
- Plugin dengan banyak aksi berbeda (mis. suite group/clan/channel/fun/richgame) tetap dipisah per aksi; tidak dipaksa menjadi satu kelompok tiga alias.
- Contoh pada brief kerja — `fun/sound.js` (`sound1`..`sound200`) dan `roleplay/roleplay.js` — sudah tidak ada di repositori karena dihapus pada Pekerjaan 1/2, sehingga tidak muncul pada inventaris ini. Suite multi-aksi yang masih ada (`clan/clan-expansion.js`, `fun/menfess-suite.js`, `channel/channel-tools.js`) tetap dipisah per aksi.
- Daftar menu/teks bantuan yang di-hardcode (`src/bot/handlers/menu.js`, plugin `menu/*`) dan `knownGeneralCommands` pada `src/services/game.js` sengaja DIPERTAHANKAN APA ADANYA: keduanya menyebut nama command asli yang tetap valid dan men-dispatch identik, sehingga tidak ada referensi rusak. Menulis ulang teks ini menjadi alias standar berisiko mengubah tampilan menu dan heuristik pencocokan jawaban game (semantic drift), jadi tidak diubah dan dilaporkan di sini. Nama standar baru tetap tersedia melalui `getValidCommands()`/`getValidCommandsSet()` dan terdokumentasi di `docs/reference/command-aliases.md`.

## Verifikasi

### Pemeriksaan statis (dijalankan)

- JavaScript syntax check: PASS — SYNTAX CHECK: PASS (677 berkas; 662 JS/CJS, 15 ESM).
- Command conflict global (alias↔alias & alias↔original): PASS — OK: 2430 unique generated aliases; no alias/alias or alias/original conflicts.
- Three-alias audit: PASS — OK: every extracted logical action has exactly three unique aliases.
- Plugin inventory: PASS — PLUGIN INVENTORY: 570 files, 25 categories, 563 literal-command files, 3 computed-command files, 4 without static command declaration, 0 syntax errors.
- Connection invariants: PASS — CONNECTION INVARIANT CHECK: PASS

### Unit test (dijalankan)

- `node --test test/*.test.js`: PASS (45 lulus, 0 gagal).
### Runtime test (TIDAK dijalankan)

- Dispatch alias runtime dan koneksi Baileys tidak dijalankan pada pipeline ini: dependency runtime belum terpasang dan bukan pengujian pairing live.
- Karena itu pemetaan alias→handler divalidasi secara statis (generator deterministik + conflict scan + audit tiga alias + unit test), bukan melalui eksekusi runtime penuh.

## Batas validasi

- Tidak ada klaim zero semantic drift yang hanya bersandar pada syntax check / unit test; hasil runtime penuh tidak diklaim.
- Status di atas dihasilkan dengan menjalankan perintah check yang sama seperti pada workflow GitHub Actions; kegagalan salah satu check akan tampil sebagai FAIL dan membuat job CI gagal.
- GitHub Actions run ID: tidak dijalankan di CI (dibangkitkan lokal)
- Full mapping is in docs/reference/command-aliases.md.
- ZIP package is produced as a GitHub Actions artifact after all quality steps pass.
