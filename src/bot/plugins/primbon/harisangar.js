export default {
    name: 'harisangar',
    category: 'primbon',
    commands: ['harisangar', 'ramal-harisangar', 'pr-haragar'],

    async execute(ctx) {
        const { masdo, m, text, quoted, isCreator, Reply, checkLimit, addLimit, primbon } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        const bln = text ? text.trim() : 'Bulan Ini';
        await masdo.sendMessage(m.chat, { react: { text: '⚠️', key: m.key } }).catch(() => {});
        const result = await primbon.hariSangar(bln);
        addLimit(m.sender, isCreator);
        if (result.card) {
            return await masdo.sendMessage(m.chat, { image: result.card, caption: result.text }, { quoted: m });
        } else {
            return Reply(result.text);
        }
        return true;
    }
};
