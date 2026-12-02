export default {
    name: 'bratgambar',
    category: 'sticker',
    commands: ['bratgambar', 'buatstiker-bratgambar', 'sk-braabar'],

    async execute(ctx) {
        const { masdo, m, text, isCreator, Reply, example, getBratBuffer, checkLimit, addLimit } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        if (!text || text.trim().length === 0) return Reply(example("halo"));

        await masdo.sendMessage(m.chat, { react: { text: "⏳", key: m.key } }).catch(() => {});
        Reply(global.mess.wait);

        try {
            const buffer = await getBratBuffer(text.trim());
            if (!buffer) throw new Error("Gagal generate brat");
            await masdo.sendAsSticker(m.chat, buffer, m, { packname: global.packname, author: global.namaOwner });
            addLimit(m.sender, isCreator);
            await masdo.sendMessage(m.chat, { react: { text: "✅", key: m.key } }).catch(() => {});
        } catch (e) {
            console.error('bratgambar error:', e);
            await masdo.sendMessage(m.chat, { react: { text: "❌", key: m.key } }).catch(() => {});
            Reply(`❌ Gagal membuat brat: ${e.message}`);
        }
        return true;
    }
};
