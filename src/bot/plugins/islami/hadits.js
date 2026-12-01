module.exports = {
    name: 'hadits',
    category: 'islami',
    commands: ['hadits', 'hadis', 'baca-hadits', 'is-hadits'],
    commandAliases: { 'baca-hadits': 'hadits', 'is-hadits': 'hadits' },

    async execute(ctx) {
        const { Dinz, m, text, isCreator, Reply, checkLimit, addLimit, ISLAMIC_ENGINE } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await Dinz.sendMessage(m.chat, { react: { text: "📚", key: m.key } }).catch(() => {});
        const res = ISLAMIC_ENGINE.getHadits();
        addLimit(m.sender, isCreator);
        return Reply(res.message);
    }
};
