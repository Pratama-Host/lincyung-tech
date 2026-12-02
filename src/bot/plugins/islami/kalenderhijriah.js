export default {
    name: 'kalenderhijriah',
    category: 'islami',
    commands: ['kalenderhijriah', 'baca-kalenderhijriah', 'is-kalriah'],

    async execute(ctx) {
        const { masdo, m, text, isCreator, Reply, checkLimit, addLimit, ISLAMIC_ENGINE } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await masdo.sendMessage(m.chat, { react: { text: "📅", key: m.key } }).catch(() => {});
        const res = await ISLAMIC_ENGINE.getKalenderHijriah();
        addLimit(m.sender, isCreator);
        return Reply(res.message);
    }
};
