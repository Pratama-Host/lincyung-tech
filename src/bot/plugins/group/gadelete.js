export default {
    name: 'gadelete',
    category: 'group',
    commands: ['gadelete', 'kelolagrup-gadelete', 'gr-gadlete'],

    async execute(ctx) {
        const { masdo, m, command, args, isCreator, Reply, botCtx, usedPrefix } = ctx;

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isAdmin && !isCreator) return Reply(global.mess.admin);
        const id = (args[0] || '').trim().toUpperCase();
        if (!id) return Reply(`⚠️ Masukkan ID giveaway. Contoh: \`${usedPrefix}${command} GA-XXXXXX\``);
        const giveaways = botCtx.getSection('giveaways', masdo) || {};
        if (!giveaways[id]) return Reply('❌ Giveaway tidak ditemukan.');
        delete giveaways[id];
        botCtx.setSection('giveaways', giveaways, masdo);
        return Reply(`🗑️ Giveaway \`${id}\` berhasil dihapus.`);
    }
};
