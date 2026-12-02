import __imp0 from './_helper.js';
const { cleanNum, resolveTargetJid: _resolveTargetJid } = __imp0;

export default {
    name: 'add',
    category: 'group',
    commands: ['add', 'tambah', 'gr-add'],

    async execute(ctx) {
        const { masdo, m, args, isCreator, Reply, usedPrefix } = ctx;
        const resolveTargetJid = () => _resolveTargetJid(m, args);

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isAdmin && !isCreator) return Reply(global.mess.admin);
        if (!m.isBotAdmin) return Reply(global.mess.botAdmin);
        const target = resolveTargetJid();
        if (!target) return Reply(`⚠️ Masukkan nomor yang ingin ditambahkan. Contoh: \`${usedPrefix}add 62812xxx\``);
        try {
            await masdo.groupParticipantsUpdate(m.chat, [target], 'add');
            return Reply(`✅ Berhasil menambahkan @${cleanNum(target)} ke grup.`, [target]);
        } catch (e) {
            return Reply(`❌ Gagal menambahkan member (mungkin privasi grup aktif): ${e.message}`);
        }
        return true;
    }
};
