export default {
    name: 'kisahnabi',
    category: 'islami',
    commands: ['kisahnabi', 'baca-kisahnabi', 'is-kishabi'],

    async execute(ctx) {
        const { masdo, m, text, isCreator, Reply, checkLimit, addLimit, ISLAMIC_ENGINE } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await masdo.sendMessage(m.chat, { react: { text: "📜", key: m.key } }).catch(() => {});
        const res = ISLAMIC_ENGINE.getKisahNabi(text ? text.trim() : '');
        addLimit(m.sender, isCreator);
        return Reply(res.message);
    }
};
