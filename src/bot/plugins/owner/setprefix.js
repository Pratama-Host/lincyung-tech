module.exports = {
    name: 'setprefix',
    category: 'owner',
    commands: ['setprefix', 'prefix', 'ow-setrfix'],

    async execute(ctx) {
        const { Dinz, m, args, isCreator, Reply, database, prefixMgr } = ctx;

        if (!isCreator) return Reply(global.mess.owner);
        if (!global.db.settings) global.db.settings = {};

        const rawArg = (args[0] || '').trim();
        const allowed = (prefixMgr && prefixMgr.MULTI_PREFIXES) || ['.', '/', '#'];
        const allowedText = allowed.map((p) => `\`${p}\``).join(', ');
        const cfg = prefixMgr ? prefixMgr.getPrefixConfig(global.db.settings) : { mode: 'multi', prefix: '.' };

        if (!rawArg) {
            return Reply(
                `\`⌜ Pengaturan Prefix ⌟\`\n` +
                `> ◦ *Prefix Utama :* \`${cfg.prefix}\`\n` +
                `> ◦ *Prefix Dikenali :* ${allowedText}\n` +
                `> ◦ *Wajib Prefix :* ✅ Ya (semua fitur harus diawali ${allowedText})\n` +
                `> ◦ *Pengecualian :* tombol / list menu (bukan ketikan pengguna)\n\n` +
                `📌 *Cara Mengubah Prefix Utama:*\n` +
                `> Contoh: \`setprefix .\`, \`setprefix /\`, \`setprefix #\``
            );
        }

        if (!allowed.includes(rawArg)) {
            return Reply(`❌ Prefix hanya boleh salah satu dari ${allowedText}.\n> Contoh: \`setprefix .\`, \`setprefix /\`, \`setprefix #\``);
        }

        global.db.settings.prefixMode = 'multi';
        global.db.settings.prefix = rawArg;
        await database.write(global.db, true);
        await Dinz.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
        return Reply(
            `\`⌜ Prefix Diperbarui ⌟\`\n` +
            `> ◦ *Prefix Utama :* \`${rawArg}\`\n` +
            `> ◦ *Prefix Dikenali :* ${allowedText}\n` +
            `> ◦ *Contoh :* \`${rawArg}menu\`, \`${rawArg}ping\`, \`${rawArg}dbstatus\`\n` +
            `> ◦ *Database :* Tersimpan permanen (tidak reset saat restart)`
        );
    }
};
