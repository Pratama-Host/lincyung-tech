export default {
    name: 'totag',
    category: 'group',
    commands: ['totag', 'kelolagrup-totag', 'gr-totag'],

    async execute(ctx) {
        const { masdo, m, isCreator, Reply } = ctx;

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isAdmin && !isCreator) return Reply(global.mess.admin);
        if (!m.quoted) return Reply('⚠️ Reply pesan yang ingin di-forward tag ke semua member.');
        const meta = await masdo.groupMetadata(m.chat).catch(() => m.metadata);
        const mentions = (meta?.participants || []).map((p) => p.jid || p.id);
        return masdo.sendMessage(m.chat, { forward: m.quoted.fakeObj, mentions });
    }
};
