# Command Alias Decisions

Pemetaan berikut dibuat untuk menghindari satu command tertangkap plugin yang tidak dimaksud.

| Command | Perilaku yang dipertahankan | Perubahan |
|---|---|---|
| `.primbon` | Primbon Jawa | Alias dihapus dari plugin menu; menu tetap melalui `.menu-primbon` / `.primbonmenu`. |
| `.open` / `.buka` | Membuka grup WhatsApp | Keduanya ditangani oleh plugin Group yang sama; tidak ada lagi fallback dari kategori RPG. |
| `.spoiler` | Readmore generator | Alias dihapus dari plugin spoiler media; gunakan `.blur` / `.mediaspoiler` untuk spoiler media. |

Pemeriksaan dilakukan oleh `scripts/check-command-conflicts.js`. Konflik baru harus diselesaikan atau ditambahkan ke allowlist dengan alasan fallback yang eksplisit.
