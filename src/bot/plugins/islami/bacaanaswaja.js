module.exports = {
    name: 'bacaanaswaja',
    category: 'islami',
    commands: ['bacaanaswaja', 'qunut', 'ratib', 'is-bacaaja'],
    commandAliases: { 'is-bacaaja': 'bacaanaswaja' },

    async execute(ctx) {
        const { Dinz, m, text, isCreator, Reply, checkLimit, addLimit, ISLAMIC_ENGINE } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await Dinz.sendMessage(m.chat, { react: { text: "📿", key: m.key } }).catch(() => {});
        const res = ISLAMIC_ENGINE.getBacaanAswaja();
        addLimit(m.sender, isCreator);
        return Reply(res.message);
    }
};
