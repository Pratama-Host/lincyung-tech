export default {
    name: 'tanggallahir',
    category: 'primbon',
    commands: ['tanggallahir', 'ramal-tanggallahir', 'pr-tanlhir'],

    async execute(ctx) {
        const { masdo, m, text, quoted, isCreator, Reply, checkLimit, addLimit, primbon } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        const tgl = text ? parseInt(text.replace(/[^0-9]/g, '')) : 1;
        await masdo.sendMessage(m.chat, { react: { text: '📅', key: m.key } }).catch(() => {});
        const result = await primbon.tanggalLahir(tgl);
        addLimit(m.sender, isCreator);
        if (result.card) {
            return await masdo.sendMessage(m.chat, { image: result.card, caption: result.text }, { quoted: m });
        } else {
            return Reply(result.text);
        }
        return true;
    }
};
