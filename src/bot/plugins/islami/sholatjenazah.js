module.exports = {
    name: 'sholatjenazah',
    category: 'islami',
    commands: ['sholatjenazah', 'jenazah', 'baca-sholatjenazah', 'is-shojzah'],
    commandAliases: { 'baca-sholatjenazah': 'sholatjenazah', 'is-shojzah': 'sholatjenazah' },

    async execute(ctx) {
        const { Dinz, m, text, isCreator, Reply, checkLimit, addLimit, ISLAMIC_ENGINE } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await Dinz.sendMessage(m.chat, { react: { text: "🤲", key: m.key } }).catch(() => {});
        const res = ISLAMIC_ENGINE.getSholatJenazah();
        addLimit(m.sender, isCreator);
        return Reply(res.message);
    }
};
