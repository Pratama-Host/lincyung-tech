import __imp0 from './_helper.js';
const { finalizeGiveaway } = __imp0;

export default {
    name: 'gaend',
    category: 'group',
    commands: ['gaend', 'kelolagrup-gaend', 'gr-gaend'],

    async execute(ctx) {
        const { masdo, m, command, args, isCreator, Reply, botCtx, usedPrefix } = ctx;

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isAdmin && !isCreator) return Reply(global.mess.admin);
        const id = (args[0] || '').trim().toUpperCase();
        if (!id) return Reply(`⚠️ Masukkan ID giveaway. Contoh: \`${usedPrefix}${command} GA-XXXXXX\``);
        const isReroll = command.includes('reroll') || command.includes('ulangi');
        const res = await finalizeGiveaway(masdo, botCtx, id, isReroll);
        if (!res) return Reply('❌ ID Giveaway tidak ditemukan.');
        return;
        return true;
    }
};
