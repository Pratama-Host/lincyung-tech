export default {
    name: 'resetlinkgc',
    category: 'group',
    commands: ['resetlinkgc', 'kelolagrup-resetlinkgc', 'gr-reslkgc'],

    async execute(ctx) {
        const { masdo, m, isCreator, Reply } = ctx;

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isAdmin && !isCreator) return Reply(global.mess.admin);
        if (!m.isBotAdmin) return Reply(global.mess.botAdmin);
        const code = await masdo.groupRevokeInvite(m.chat);
        return Reply(`♻️ Link grup berhasil direset!\n🔗 Link baru: https://chat.whatsapp.com/${code}`);
    }
};
