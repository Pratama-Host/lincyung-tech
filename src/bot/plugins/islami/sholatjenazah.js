export default {
    name: 'sholatjenazah',
    category: 'islami',
    commands: ['sholatjenazah', 'baca-sholatjenazah', 'is-shojzah'],

    async execute(ctx) {
        const { masdo, m, text, isCreator, Reply, checkLimit, addLimit, ISLAMIC_ENGINE } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await masdo.sendMessage(m.chat, { react: { text: "🤲", key: m.key } }).catch(() => {});
        const res = ISLAMIC_ENGINE.getSholatJenazah();
        addLimit(m.sender, isCreator);
        return Reply(res.message);
    }
};
