import __imp0 from './_helper.js';
const { cleanNum, resolveTargetJid: _resolveTargetJid } = __imp0;

export default {
    name: 'promote',
    category: 'group',
    commands: ['promote', 'naikkan', 'gr-promote'],

    async execute(ctx) {
        const { masdo, m, args, isCreator, Reply } = ctx;
        const resolveTargetJid = () => _resolveTargetJid(m, args);

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isAdmin && !isCreator) return Reply(global.mess.admin);
        if (!m.isBotAdmin) return Reply(global.mess.botAdmin);
        const target = resolveTargetJid();
        if (!target) return Reply(`⚠️ Tag atau reply member yang ingin dijadikan admin.`);
        await masdo.groupParticipantsUpdate(m.chat, [target], 'promote');
        return Reply(`👑 @${cleanNum(target)} telah dipromosikan menjadi Admin Grup!`, [target]);
    }
};
