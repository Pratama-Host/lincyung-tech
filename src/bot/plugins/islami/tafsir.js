export default {
    name: 'tafsir',
    category: 'islami',
    commands: ['tafsir', 'baca-tafsir', 'is-tafsir'],

    async execute(ctx) {
        const { masdo, m, text, isCreator, Reply, checkLimit, addLimit, ISLAMIC_ENGINE } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        let surahNum = parseInt(text) || 1;
        await masdo.sendMessage(m.chat, { react: { text: "📚", key: m.key } }).catch(() => {});
        const res = await ISLAMIC_ENGINE.getTafsir(surahNum);
        addLimit(m.sender, isCreator);
        return Reply(res.message);
    }
};
