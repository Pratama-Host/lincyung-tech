export default {
    name: 'potensipenyakit',
    category: 'primbon',
    commands: ['potensipenyakit', 'ramal-potensipenyakit', 'pr-potpkit'],

    async execute(ctx) {
        const { masdo, m, text, quoted, isCreator, Reply, checkLimit, addLimit, primbon } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        const query = text ? text.trim() : 'Senin Pon';
        await masdo.sendMessage(m.chat, { react: { text: '🩺', key: m.key } }).catch(() => {});
        const result = await primbon.potensiPenyakit(query);
        addLimit(m.sender, isCreator);
        if (result.card) {
            return await masdo.sendMessage(m.chat, { image: result.card, caption: result.text }, { quoted: m });
        } else {
            return Reply(result.text);
        }
        return true;
    }
};
