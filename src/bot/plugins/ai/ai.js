export default {
    name: 'ai',
    category: 'ai',
    commands: ['ai', 'info-ai', 'ai-ai'],

    async execute(ctx) {
        const { masdo, m, text, isCreator, Reply, example, axios, checkLimit, addLimit } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);

        if (!text || text.trim().length === 0) {
            return Reply(example("siapa presiden pertama indonesia?"));
        }

        await masdo.sendMessage(m.chat, { react: { text: '🤖', key: m.key } }).catch(() => {});
        Reply(global.mess.wait);

        try {
            const baseUrl = global.apiMasdo;
            const apiKey = global.ApikeyMasdo;
            const apiUrl = `${baseUrl}/ai/gemini?apikey=${apiKey}&prompt=${encodeURIComponent(text.trim())}`;
            const response = await axios.get(apiUrl, { timeout: 45000 });
            const json = response.data;

            if (!json.status || !json.result) {
                await masdo.sendMessage(m.chat, { react: { text: '❌', key: m.key } }).catch(() => {});
                return Reply("❌ Maaf, AI sedang tidak dapat merespon pertanyaan saat ini.");
            }

            await Reply(json.result);
            addLimit(m.sender, isCreator);
            await masdo.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
        } catch (err) {
            console.error('AI Gemini error:', err?.message || err);
            await masdo.sendMessage(m.chat, { react: { text: '❌', key: m.key } }).catch(() => {});
            return Reply(`❌ Terjadi kesalahan saat memproses AI: ${err?.message}`);
        }
        return true;
    }
};
