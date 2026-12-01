module.exports = {
    name: 'sholatsunnah',
    category: 'islami',
    commands: ['sholatsunnah', 'tatacarasholat', 'baca-sholatsunnah', 'is-shosnah'],
    commandAliases: { 'baca-sholatsunnah': 'sholatsunnah', 'is-shosnah': 'sholatsunnah' },

    async execute(ctx) {
        const { Dinz, m, text, isCreator, Reply, checkLimit, addLimit, ISLAMIC_ENGINE } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await Dinz.sendMessage(m.chat, { react: { text: "🕌", key: m.key } }).catch(() => {});
        const res = ISLAMIC_ENGINE.getSholatSunnah(text ? text.trim() : '');
        addLimit(m.sender, isCreator);
        return Reply(res.message);
    }
};
