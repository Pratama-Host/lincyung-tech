import youtubeGist from '../../../services/youtube.js';

export default {
    name: 'ytmlirik',
    category: 'downloader',
    commands: ['ytmlirik', 'unduh-ytmlirik', 'dl-ytmirik'],

    async execute(ctx) {
        const { masdo, m, text, isCreator, Reply, example, checkLimit, addLimit } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);

        const query = (text || m.quoted?.text || '').trim();
        if (!query) return Reply(example("Linkin Park Numb"));

        await masdo.sendMessage(m.chat, { react: { text: '📝', key: m.key } }).catch(() => {});
        try {
            const res = await youtubeGist.getYtMusicLyrics(query);
            if (!res.lyrics) {
                await masdo.sendMessage(m.chat, { react: { text: '❌', key: m.key } }).catch(() => {});
                return Reply(`❌ Lirik tidak tersedia di YouTube Music untuk *${res.title || query}*.`);
            }
            const caption = `\`⌜ YouTube Music Lyrics ⌟\`\n> ◦ *Judul :* ${res.title}\n> ◦ *Artis :* ${res.artist}\n> ◦ *Sumber :* ${res.source}\n\n${res.lyrics}`;
            await Reply(caption);
            addLimit(m.sender, isCreator);
            await masdo.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
        } catch (err) {
            console.error('ytmlirik error:', err?.message || err);
            await masdo.sendMessage(m.chat, { react: { text: '❌', key: m.key } }).catch(() => {});
            return Reply(`❌ Gagal mengambil lirik YouTube Music: ${err?.message || err}`);
        }
        return true;
    }
};
