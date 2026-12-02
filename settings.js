import { fileURLToPath as __f2p } from 'url';
const __filename = __f2p(import.meta.url);
/*
 * Konfigurasi Utama Bot
 * Ubah nomor owner, nama bot, foto menu, payment, dan API di file ini.
 */

process.env.FORCE_COLOR = '3';
import fs from 'fs';
import chalk from 'chalk';
chalk.level = 3;

import __imp0 from './package.json';
const { version } = __imp0;
import botCtx from './src/core/context.js';
import lincyungIdentity from './src/config/identity.js';
botCtx.installGlobalContextProps();

// Identitas publik tunggal; tidak mengubah mekanisme koneksi/session Baileys.
global.lincyungIdentity = lincyungIdentity;
global.projectSource = lincyungIdentity.project.source;

// ===================================================
// 1. IDENTITAS BOT & OWNER
// ===================================================
global.owner = lincyungIdentity.owner.number; // Nomor owner dalam format internasional tanpa '+'.
global.versi = version;             // Versi script bot
global.namaOwner = lincyungIdentity.owner.name;
global.packname = lincyungIdentity.bot.packname;
global.botname = lincyungIdentity.bot.name;
global.asciiName = lincyungIdentity.bot.asciiName;
global.asciiFont = 'ANSI Shadow';   // Font banner ASCII

// ===================================================
// 2. KONEKSI & DATABASE (LOKAL + MONGODB CLOUD)
// ===================================================
global.pairing_code = true;         // true = pairing code, false = scan QR
global.custompairing = '12345678';  // Kode custom pairing (8 karakter)
global.tempatDB = 'database.json';  // Nama file database tunggal di folder data/

// MongoDB Cloud (REKOMENDASI agar progres database user/grup tidak hilang saat restart/pindah panel)
// - Kosongkan ('') jika cuma mau pakai file lokal data/database.json
// - Session login WA TIDAK disimpan ke MongoDB (tetap 100% lokal di folder ./session masing-masing)
global.mongoUri = 'mongodb+srv://dinzidam_db_user:YkCxB0hSYRFWjI7u@dinzid.qefopdl.mongodb.net/?retryWrites=true&w=majority';
global.mongoDbName = 'shiki_ai';
global.mongoSession = false;         // Session WA selalu lokal masing-masing (tidak disimpan ke MongoDB)

// ===================================================
// 3. INTEGRASI API
// ===================================================
global.apiMasdo = 'https://docs.lamora.my.id';
global.ApikeyMasdo = 'alipaiapikeybaru';

// API Alight Motion Workers
global.amApiBase = 'https://am.gadingkencana04.workers.dev';
global.amApiKey = '';

// ===================================================
// 4. MEDIA & PEMBAYARAN
// ===================================================
global.audiomenu = true;            // Aktifkan VN/audio otomatis saat buka menu

global.image = {
	menu: '', // Thumbnail default dibaca dari assets/media/menu.jpg (Lincyung Tech).
	qris: "https://db.lamora.my.id/uploads/logo_file-1790541121093.jpg"
};

global.payment = {
	qris: "https://db.lamora.my.id/uploads/logo_file-1790541121093.jpg",
	dana: "62888888",
	gopay: "62888888",
	an: "HuTao - MD"
};

// Email default profil/blog owner; nama properti lama dipertahankan untuk kompatibilitas.
global.cpanelEmail = {
	defaultEmail: 'dinz04@gmail.com'
};

// ===================================================
// 6. PESAN RESPON BAWAAN
// ===================================================
global.mess = {
	owner: `LINCYUNG TECH / AKSES TERBATAS\nAksi ini hanya tersedia untuk owner bot.\nPeriksa akun yang digunakan atau hubungi owner bila akses ini seharusnya tersedia.`,
	admin: `LINCYUNG TECH / AKSES TERBATAS\nPerintah ini hanya dapat digunakan oleh admin grup.`,
	botAdmin: `LINCYUNG TECH / PERLU ADMIN\nJadikan bot sebagai admin grup, lalu ulangi perintah.`,
	group: `LINCYUNG TECH / KONTEKS GRUP\nPerintah ini hanya dapat dijalankan di dalam grup WhatsApp.`,
	wait: `LINCYUNG TECH / SEDANG MEMPROSES\nPermintaan diterima. Mohon tunggu sampai proses selesai.`,
	error: `LINCYUNG TECH / TERJADI KESALAHAN\nProses belum berhasil diselesaikan. Periksa detail pesan atau coba kembali.`,
	done: `LINCYUNG TECH / SELESAI\nPermintaan berhasil diproses.`,
	prem: `LINCYUNG TECH / FITUR PREMIUM\nFitur ini memerlukan akses premium.`,
	limit: `LINCYUNG TECH / BATAS PENGGUNAAN\nLimit harian telah tercapai. Ketik \`claim\` untuk mengambil bonus limit yang tersedia.`
};

// Auto-reload otomatis saat file settings.js disimpan
let file = require.resolve(__filename);
fs.unwatchFile(file);
fs.watchFile(file, () => {
	fs.unwatchFile(file);
	console.log(chalk.redBright(`Update ${__filename}`));
	delete require.cache[file];
	require(file);
});
