module.exports = {
    name: 'niatpuasa',
    category: 'islami',
    commands: ['niatpuasa', 'puasa', 'baca-niatpuasa', 'is-niapasa'],
    commandAliases: { 'baca-niatpuasa': 'niatpuasa', 'is-niapasa': 'niatpuasa' },

    async execute(ctx) {
        const { Dinz, m, text, isCreator, Reply, checkLimit, addLimit, ISLAMIC_ENGINE } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await Dinz.sendMessage(m.chat, { react: { text: "🌙", key: m.key } }).catch(() => {});
        const res = ISLAMIC_ENGINE.getNiatPuasa();
        addLimit(m.sender, isCreator);
        return Reply(res.message);
    }
};
