export default {
    name: 'bratgura',
    category: 'sticker',
    commands: ['bratgura', 'buatstiker-bratgura', 'sk-bragura'],

    async execute(ctx) {
        const { masdo, m, text, isCreator, Reply, example, renderBratGura, checkLimit, addLimit } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        if (!text || text.trim().length === 0) return Reply(example("halo gura"));

        await masdo.sendMessage(m.chat, { react: { text: "⏳", key: m.key } }).catch(() => {});
        Reply(global.mess.wait);

        try {
            const buffer = await renderBratGura(text.trim());
            await masdo.sendAsSticker(m.chat, buffer, m, { packname: global.packname, author: global.namaOwner });
            addLimit(m.sender, isCreator);
            await masdo.sendMessage(m.chat, { react: { text: "✅", key: m.key } }).catch(() => {});
        } catch (e) {
            console.error('bratgura error:', e);
            await masdo.sendMessage(m.chat, { react: { text: "❌", key: m.key } }).catch(() => {});
            Reply(`❌ Gagal membuat brat gura: ${e.message}`);
        }
        return true;
    }
};
