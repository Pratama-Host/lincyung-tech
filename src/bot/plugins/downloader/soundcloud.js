export default {
    name: 'soundcloud',
    category: 'downloader',
    commands: ['soundcloud', 'unduh-soundcloud', 'dl-soucoud'],

    async execute(ctx) {
        const { masdo, m, command, text, quoted, isCreator, Reply, axios, checkLimit, addLimit } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        if (!text || text.trim().length === 0) {
            return Reply(`\`⌜ SoundCloud ⌟\`\n> ◦ *Format :* ${command} judul_lagu`);
        }

        await masdo.sendMessage(m.chat, { react: { text: '🎧', key: m.key } }).catch(() => {});
        Reply(global.mess.wait);

        const baseUrl = global.apiMasdo;
        const apiKey = global.ApikeyMasdo;

        try {
            const res = await axios.get(`${baseUrl}/download/soundcloudplay?apikey=${apiKey}&query=${encodeURIComponent(text.trim())}`, { timeout: 45000 });
            const data = res.data?.result;
            if (!data || (!data.audio && !data.download && !data.url)) throw new Error("Lagu SoundCloud tidak ditemukan.");

            const audioUrl = data.audio || data.download || data.url;
            const captionTxt = `\`⌜ SoundCloud Track ⌟\`
> ◦ *Judul :* ${data.title || text.trim()}
> ◦ *Artis :* ${data.artist || data.author || '-'}`;

            if (data.thumbnail || data.image) {
                try {
                    await masdo.sendMessage(m.chat, { image: { url: data.thumbnail || data.image }, caption: captionTxt }, { quoted: m });
                } catch (eImg) {}
            }

            const aRes = await axios.get(audioUrl, { responseType: 'arraybuffer', timeout: 45000 });
            await masdo.sendMessage(m.chat, {
                audio: Buffer.from(aRes.data),
                mimetype: 'audio/mpeg',
                fileName: `${data.title || 'soundcloud'}.mp3`
            }, { quoted: m });

            addLimit(m.sender, isCreator);
            await masdo.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
        } catch (e) {
            await masdo.sendMessage(m.chat, { react: { text: '❌', key: m.key } }).catch(() => {});
            Reply(`❌ Gagal memutar SoundCloud: ${e.response?.data?.error || e.message}`);
        }
        return true;
    }
};
