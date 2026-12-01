module.exports = {
    name: 'tahlil',
    category: 'islami',
    commands: ['tahlil', 'doatahlil', 'baca-tahlil', 'is-tahlil'],
    commandAliases: { 'baca-tahlil': 'tahlil', 'is-tahlil': 'tahlil' },

    async execute(ctx) {
        const { Dinz, m, text, isCreator, Reply, checkLimit, addLimit, ISLAMIC_ENGINE } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await Dinz.sendMessage(m.chat, { react: { text: "📖", key: m.key } }).catch(() => {});
        const res = ISLAMIC_ENGINE.getTahlil();
        addLimit(m.sender, isCreator);
        return Reply(res.message);
    }
};
