module.exports = {
    name: 'asmaulhusna',
    category: 'islami',
    commands: ['asmaulhusna', 'asmaul', 'baca-asmaulhusna', 'is-asmlsna'],
    commandAliases: { 'baca-asmaulhusna': 'asmaulhusna', 'is-asmlsna': 'asmaulhusna' },

    async execute(ctx) {
        const { Dinz, m, text, isCreator, Reply, checkLimit, addLimit, ISLAMIC_ENGINE } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await Dinz.sendMessage(m.chat, { react: { text: "✨", key: m.key } }).catch(() => {});
        const res = ISLAMIC_ENGINE.getAsmaulHusna(text ? text.trim() : '');
        addLimit(m.sender, isCreator);
        return Reply(res.message);
    }
};
