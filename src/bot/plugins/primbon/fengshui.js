export default {
    name: 'fengshui',
    category: 'primbon',
    commands: ['fengshui', 'ramal-fengshui', 'pr-fenshui'],

    async execute(ctx) {
        const { masdo, m, text, quoted, isCreator, Reply, checkLimit, addLimit, primbon } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await masdo.sendMessage(m.chat, { react: { text: '🏯', key: m.key } }).catch(() => {});
        const result = await primbon.fengShui();
        addLimit(m.sender, isCreator);
        if (result.card) {
            return await masdo.sendMessage(m.chat, { image: result.card, caption: result.text }, { quoted: m });
        } else {
            return Reply(result.text);
        }
        return true;
    }
};
