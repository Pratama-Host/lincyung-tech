const { formatCard } = require('./_helper');

module.exports = {
    name: 'linkgc',
    category: 'group',
    commands: ['linkgc', 'kelolagrup-linkgc', 'gr-linkgc'],

    async execute(ctx) {
        const { Dinz, m, isCreator, Reply } = ctx;

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isAdmin && !isCreator) return Reply(global.mess.admin);
        if (!m.isBotAdmin) return Reply(global.mess.botAdmin);
        const code = await Dinz.groupInviteCode(m.chat);
        return Reply(formatCard({
            icon: '🔗',
            title: 'LINK INVITE GRUP',
            rows: [
                { label: 'Grup', value: m.metadata?.subject || m.chat },
                { label: 'Link', value: `https://chat.whatsapp.com/${code}` }
            ]
        }));
    }
};
