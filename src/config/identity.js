'use strict';

/**
 * Identitas publik Lincyung Tech.
 *
 * Modul ini hanya menyimpan metadata produk/kontak publik. Jangan menaruh
 * token, API key, password, kredensial panel, atau data autentikasi di sini.
 * Pengaturan koneksi WhatsApp tetap berada pada jalur konfigurasi orisinal.
 */
const identity = {
    project: {
        name: 'Lincyung Tech',
        source: 'Komunikasi',
        license: 'MIT'
    },
    bot: {
        name: 'Lincyung Tech',
        packname: 'Lincyung Tech',
        asciiName: 'LINCYUNG TECH',
        asciiFont: 'ANSI Shadow',
        number: '6287881316151'
    },
    owner: {
        name: 'Alfredo Philia',
        number: '6287881316151'
    },
    channel: {
        name: 'Lincyung Tech',
        url: 'https://whatsapp.com/channel/0029Vb5fse6Fi8xUSdIjI53X',
        id: '120363404671217497@newsletter'
    }
};

function deepFreeze(value) {
    if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
    Object.freeze(value);
    for (const child of Object.values(value)) deepFreeze(child);
    return value;
}

module.exports = deepFreeze(identity);
