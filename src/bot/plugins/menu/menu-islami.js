module.exports = {
    name: 'menu-islami',
    category: 'menu',
    commands: ['menu-islami', 'menuislami', 'islamimenu', 'islami', 'islam', 'mn-mensami'],
    commandAliases: { 'mn-mensami': 'menu-islami' },

    async execute(ctx) {
        const { Dinz, m, text, Reply, menureply, formatWithPrefix } = ctx;

        await Dinz.sendMessage(m.chat, { react: { text: '⏳', key: m.key } }).catch(() => {});
        try {
            await menureply(global.menuislami);
            await Dinz.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
        } catch (e) {
            await Reply(formatWithPrefix(global.menuislami));
            await Dinz.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
        }
        return true;
    }
};
