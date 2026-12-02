import __imp0 from './_helper.js';
const { formatCard } = __imp0;

export default {
    name: 'linkgc',
    category: 'group',
    commands: ['linkgc', 'kelolagrup-linkgc', 'gr-linkgc'],

    async execute(ctx) {
        const { masdo, m, Reply } = ctx;

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isBotAdmin) return Reply(global.mess.botAdmin);
        const code = await masdo.groupInviteCode(m.chat);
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
