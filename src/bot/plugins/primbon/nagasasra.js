export default {
    name: 'nagasasra',
    category: 'primbon',
    commands: ['nagasasra', 'ramal-nagasasra', 'pr-nagssra'],

    async execute(ctx) {
        const { masdo, m, text, quoted, isCreator, Reply, checkLimit, addLimit, primbon } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await masdo.sendMessage(m.chat, { react: { text: '🐉', key: m.key } }).catch(() => {});
        const result = await primbon.nagaHari();
        addLimit(m.sender, isCreator);
        if (result.card) {
            return await masdo.sendMessage(m.chat, { image: result.card, caption: result.text }, { quoted: m });
        } else {
            return Reply(result.text);
        }
        return true;
    }
};
