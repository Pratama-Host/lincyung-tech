export default {
    name: 'tovideo',
    category: 'tools',
    commands: ['tovideo', 'olah-tovideo', 'tl-tovideo'],

    async execute(ctx) {
        const {
            masdo, m, text, quoted, mime, qmsg, isCreator, Reply, example, checkLimit, addLimit,
            toVideo, toVideoFromSticker
        } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        const targetType = (quoted && quoted.type) || (m.quoted && m.quoted.type) || m.type || '';
        const isSticker = /webp/i.test(mime) || /sticker/i.test(targetType);
        const isAudio = /audio/i.test(mime) || /audio/i.test(targetType);
        const isVideo = /video|gif/i.test(mime) || /video/i.test(targetType);

        if (!isSticker && !isAudio && !isVideo) {
            return Reply(example("stiker bergerak / audio / video"));
        }

        await masdo.sendMessage(m.chat, { react: { text: "⏳", key: m.key } }).catch(() => {});

        try {
            let buffer = null;
            if (typeof qmsg?.download === 'function') {
                buffer = await qmsg.download();
            } else if (m.quoted && typeof m.quoted.download === 'function') {
                buffer = await m.quoted.download();
            } else if (quoted && typeof quoted.download === 'function') {
                buffer = await quoted.download();
            } else if (typeof m.download === 'function') {
                buffer = await m.download();
            } else if (typeof masdo.downloadMediaMessage === 'function') {
                buffer = await masdo.downloadMediaMessage(m.quoted || quoted || m);
            }

            if (!buffer) throw new Error("Gagal mengunduh media.");

            const vidBuffer = isSticker
                ? await toVideoFromSticker(buffer)
                : await toVideo(buffer, isAudio ? 'mp3' : 'mp4');

            await masdo.sendMessage(m.chat, {
                video: vidBuffer,
                caption: `\`⌜ Media To Video ⌟\`\n> ◦ *Status :* Berhasil diubah ke video MP4`,
                mimetype: 'video/mp4'
            }, { quoted: m });

            addLimit(m.sender, isCreator);
            await masdo.sendMessage(m.chat, { react: { text: "✅", key: m.key } }).catch(() => {});
        } catch (e) {
            await masdo.sendMessage(m.chat, { react: { text: "❌", key: m.key } }).catch(() => {});
            return Reply(`❌ Gagal mengubah media ke video: ${e.message}`);
        }
        return true;
    }
};
