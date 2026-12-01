# Peta Alias Command Lincyung Tech

Pemetaan lengkap dibuat dari sumber plugin aktif menggunakan npm run aliases:export. Tabel dipisahkan per **aksi logis**, bukan per berkas plugin. Dengan demikian, plugin suite tetap mempertahankan setiap operasi yang berbeda.

## Kontrak alias

Setiap aksi memiliki tepat tiga alias unik:
1. Alias utama berbahasa Indonesia.
2. Sinonim yang mudah dikenali.
3. Singkatan pendek.

Semua alias ditulis huruf kecil tanpa spasi. Ketiganya didaftarkan ke plugin yang sama dan dinormalisasi ke command kanonis sebelum execute(ctx) dijalankan. Argumen, izin, cooldown, handler, dan efek samping tidak diubah.

## Pemetaan lengkap

Jalankan npm run aliases:export untuk membangkitkan tabel lengkap dari seluruh deklarasi plugin saat ini. Tabel mencatat kategori, path plugin, aksi kanonis, alias utama, sinonim, dan singkatan. Jalankan setelah menambah atau mengubah command plugin.

## Pemeriksaan

- npm run aliases:export menghasilkan tabel referensi lengkap.
- npm run aliases:audit memeriksa jumlah dan format alias per aksi logis.
- node scripts/check-command-conflicts.js memeriksa benturan alias lintas aksi.
- GitHub Actions menjalankan audit bersama tes, syntax check, inventaris plugin, dan pemeriksaan invariants.
