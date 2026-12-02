export default {
    name: 'primbonjawa',
    category: 'primbon',
    commands: ['primbonjawa', 'ramal-primbonjawa', 'pr-prioawa'],

    async execute(ctx) {
        const { masdo, m, text, quoted, isCreator, Reply, checkLimit, addLimit, primbon } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        const targetName = text ? text.trim() : (m.pushName || 'User');
        await masdo.sendMessage(m.chat, { react: { text: '📜', key: m.key } }).catch(() => {});
        const result = await primbon.primbonJawa(targetName);
        addLimit(m.sender, isCreator);
        if (result.card) {
            return await masdo.sendMessage(m.chat, { image: result.card, caption: result.text }, { quoted: m });
        } else {
            return Reply(result.text);
        }
        return true;
    }
};
