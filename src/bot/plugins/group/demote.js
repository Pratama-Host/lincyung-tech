import __imp0 from './_helper.js';
const { cleanNum, resolveTargetJid: _resolveTargetJid } = __imp0;

export default {
    name: 'demote',
    category: 'group',
    commands: ['demote', 'turunkan', 'gr-demote'],

    async execute(ctx) {
        const { masdo, m, args, isCreator, Reply } = ctx;
        const resolveTargetJid = () => _resolveTargetJid(m, args);

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isAdmin && !isCreator) return Reply(global.mess.admin);
        if (!m.isBotAdmin) return Reply(global.mess.botAdmin);
        const target = resolveTargetJid();
        if (!target) return Reply(`⚠️ Tag atau reply admin yang ingin diturunkan.`);
        await masdo.groupParticipantsUpdate(m.chat, [target], 'demote');
        return Reply(`📉 @${cleanNum(target)} telah diturunkan menjadi Member Biasa.`, [target]);
    }
};
