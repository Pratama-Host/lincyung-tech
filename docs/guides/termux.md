# Panduan menjalankan Lincyung Tech di Termux

Panduan ini menjelaskan penggunaan source Lincyung Tech di Android. Ini tidak mengubah jalur koneksi Baileys: session WhatsApp tetap lokal, login tetap menggunakan mekanisme pairing code/QR dari source, dan reconnect tetap ditangani oleh core asli.

## 1. Persiapan

1. Pasang Termux dari F-Droid atau GitHub Releases.
2. Pastikan jaringan stabil dan sediakan ruang kosong yang cukup.
3. Gunakan nomor WhatsApp yang memang akan dijadikan akun bot.

```bash
pkg update && pkg upgrade -y
pkg install nodejs git ffmpeg unzip -y
node -v
```

**Catatan:** jangan mengganti versi Node yang sudah digunakan pada instance Pterodactyl stabil hanya karena panduan Termux ini. Versi Node pada panel dan versi di perangkat Android merupakan lingkungan berbeda.

## 2. Siapkan source

Belum ada URL repository GitHub khusus Lincyung Tech yang ditetapkan dalam spesifikasi proyek. Karena itu, jangan clone repository upstream lama dengan asumsi bahwa itu repository Lincyung Tech.

Ekstrak ZIP Lincyung Tech ke home Termux:

```bash
termux-setup-storage
mkdir -p ~/Lincyung-Tech
cp /sdcard/Download/Lincyung-Tech.zip ~/Lincyung-Tech.zip
unzip -o ~/Lincyung-Tech.zip -d ~/Lincyung-Tech
cd ~/Lincyung-Tech
```

Simpan proyek di home Termux (`~`), bukan langsung menjalankan `npm install` dari `/sdcard`, karena filesystem penyimpanan bersama Android tidak selalu mendukung symlink `node_modules`.

## 3. Instalasi dan konfigurasi

```bash
npm install --allow-git=all --no-audit --no-fund
```

Identitas publik ada di `src/config/identity.js`. Pengaturan runtime source tetap berada di `settings.js`. Jangan mengubah atau menghapus folder `session` bila akun WhatsApp masih tertaut dan ingin dipertahankan.

## 4. Menjalankan bot

Jalankan launcher Termux asli:

```bash
bash termux-start.sh
```

Launcher tetap menggunakan `node index.js --pairing-code` sebagaimana source asal. Pada login pertama, ikuti instruksi pairing code atau QR di terminal. Jika environment variable `PAIRING_NUMBER` atau `BOT_NUMBER` diisi, core akan menggunakan nomor tersebut sesuai mekanisme bawaan.

## 5. Menjaga Termux tetap aktif

- Aktifkan wake lock melalui Termux bila diperlukan.
- Atur baterai Termux ke mode unrestricted/tidak dibatasi.
- Jangan swipe-force-stop Termux saat bot berjalan.
- Pertahankan folder `session` dan `data` agar login serta data lokal tidak hilang.

## 6. Perintah harian

```bash
cd ~/Lincyung-Tech
bash termux-start.sh
```

Hentikan proses secara normal dengan `CTRL + C`. Jangan menghapus session sebagai langkah pertama troubleshooting; penghapusan session memaksa proses pairing ulang.

## 7. Troubleshooting dasar

| Gejala | Langkah awal |
|---|---|
| `Cannot find module` | Jalankan instalasi dependency sesuai source, lalu periksa pesan modul yang gagal. |
| `ETIMEDOUT` | Periksa jaringan, kemudian ulangi instalasi yang gagal. |
| `EPERM` saat symlink | Pastikan proyek berada di home Termux, bukan `/sdcard`. |
| Bot berhenti saat layar mati | Atur optimasi baterai Termux dan wake lock. |
| Pairing tidak muncul | Periksa log terminal dan environment variable pairing. Jangan hapus session tanpa memahami konsekuensinya. |
| Session tertaut tetapi startup gagal | Simpan log lengkap; jangan mengganti dependency Baileys atau file koneksi sebagai percobaan pertama. |

## 8. Batas perubahan koneksi

`index.js`, `src/core/bot.js`, `src/core/message.js`, `termux-start.sh`, konfigurasi start panel, dan resolusi dependency Baileys merupakan area beku dalam rebrand ini. Jalankan `node scripts/verify-connection-invariants.js` setelah mengubah source untuk memastikan berkas dan kontrak runtime tersebut belum berubah.
