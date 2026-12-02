export default {
    name: 'setnamegc',
    category: 'group',
    commands: ['setnamegc', 'aturnamegc', 'gr-setaegc'],

    async execute(ctx) {
        const { masdo, m, text, isCreator, Reply, usedPrefix } = ctx;

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isAdmin && !isCreator) return Reply(global.mess.admin);
        if (!m.isBotAdmin) return Reply(global.mess.botAdmin);
        if (!text.trim()) return Reply(`⚠️ Masukkan nama grup baru. Contoh: \`${usedPrefix}setnamegc Komunitas Lincyung\``);
        await masdo.groupUpdateSubject(m.chat, text.trim());
        return Reply(`✅ Nama grup berhasil diubah menjadi *${text.trim()}*.`);
    }
};
