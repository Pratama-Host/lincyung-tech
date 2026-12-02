export default {
    name: 'tohitam',
    category: 'maker',
    commands: ['tohitam', 'buat-tohitam', 'mk-tohitam'],

    async execute(ctx) {
        const {
            masdo, m, text, quoted, isCreator, Reply, example, uploadToCDN, axios, checkLimit,
            addLimit
        } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);

        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || "";

        if (!/image/i.test(mime)) return Reply(example("dengan reply gambar"));

        await masdo.sendMessage(m.chat, { react: { text: "⏰", key: m.key } }).catch(() => {});
        Reply(global.mess.wait);

        const PROMPT_HITAM = `Make the person skin tone darker and tanned, rich deep dark skin complexion, natural lighting, high quality portrait, keep original facial features, face, hair, and head shape identical.`;

        try {
            const userImageBuffer = await q.download();
            if (!userImageBuffer) throw new Error("Gagal mengunduh gambar Anda.");

            const userImageUrl = await uploadToCDN(userImageBuffer, mime);
            if (!userImageUrl) throw new Error("Gagal upload gambar ke server");

            const baseUrl = global.apiMasdo;
            const apiKey = global.ApikeyMasdo;
            const apiUrl = `${baseUrl}/imagecreator/bananaai?apikey=${apiKey}&url=${encodeURIComponent(userImageUrl)}&prompt=${encodeURIComponent(PROMPT_HITAM)}`;

            const response = await axios.get(apiUrl, {
                responseType: "arraybuffer",
                timeout: 180000,
                headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
            });

            const hasilBuffer = Buffer.from(response.data);

            await masdo.sendMessage(m.chat, {
                image: hasilBuffer,
                caption: `\`⌜ To Hitam AI ⌟\`\n> ◦ *Status :* Sukses Dibuat\n> ◦ *Efek :* Kulit Hitam / Tanned Realistis`
            }, { quoted: m });

            addLimit(m.sender, isCreator);
            await masdo.sendMessage(m.chat, { react: { text: "✅", key: m.key } }).catch(() => {});

        } catch (e) {
            console.error('[TOHITAM ERROR]', e);
            await masdo.sendMessage(m.chat, { react: { text: "❌", key: m.key } }).catch(() => {});
            Reply(`❌ Gagal mengedit foto: ${e.message}`);
        }
        return true;
    }
};
