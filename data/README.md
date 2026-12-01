# Runtime data directory

Arsip distribusi sengaja tidak menyertakan `database.json`. Source akan membuat file database lokal saat storage pertama kali diinisialisasi jika file tersebut belum ada.

Saat memperbarui instance yang sudah berjalan, pertahankan seluruh isi `data/`, `session/`, `jadibot-session/`, `node_modules/`, dan file environment yang ada. Jangan menimpa data runtime dengan arsip source.
