export default {
    name: 'asupan',
    category: 'search',
    commands: ['asupan', 'cari-asupan', 'sr-asupan'],

    async execute(ctx) {
        const { masdo, m, text, quoted, isCreator, isPrem, Reply, axios, checkLimit, addLimit } = ctx;

        if (!isPrem && !isCreator) return Reply(global.mess.prem);
        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        await masdo.sendMessage(m.chat, { react: { text: '✨', key: m.key } }).catch(() => {});
        Reply(global.mess.wait);

        const baseUrl = global.apiMasdo;
        const apiKey = global.ApikeyMasdo;

        try {
            const res = await axios.get(`${baseUrl}/random/asupan?apikey=${apiKey}`, { timeout: 45000 });
            const data = res.data?.result || res.data;
            const vUrl = data.url || data.video || data.download;
            if (!vUrl) throw new Error("Gagal mengambil video asupan.");

            await masdo.sendMessage(m.chat, {
                video: { url: vUrl },
                caption: `\`⌜ Video Asupan Random ⌟\`\n> ◦ *Status :* Sukses`,
                mimetype: 'video/mp4'
            }, { quoted: m });

            addLimit(m.sender, isCreator);
            await masdo.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
        } catch (e) {
            await masdo.sendMessage(m.chat, { react: { text: '❌', key: m.key } }).catch(() => {});
            Reply(`❌ Asupan Error: ${e.response?.data?.error || e.message}`);
        }
        return true;
    }
};
