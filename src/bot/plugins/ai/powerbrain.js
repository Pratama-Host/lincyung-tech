export default {
    name: 'powerbrain',
    category: 'ai',
    commands: ['powerbrain', 'info-powerbrain', 'ai-powbain'],

    async execute(ctx) {
        const { masdo, m, command, text, isCreator, Reply, example, axios, checkLimit, addLimit } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);

        if (!text || text.trim().length === 0) {
            return Reply(example("siapa kamu?"));
        }

        await masdo.sendMessage(m.chat, { react: { text: '🤖', key: m.key } }).catch(() => {});
        Reply(global.mess.wait);

        try {
            const baseUrl = global.apiMasdo;
            const apiKey = global.ApikeyMasdo;
            const apiUrl = `${baseUrl}/ai/${command}?apikey=${apiKey}&prompt=${encodeURIComponent(text.trim())}`;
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
            console.error(`${command} error:`, err?.message || err);
            await masdo.sendMessage(m.chat, { react: { text: '❌', key: m.key } }).catch(() => {});
            return Reply(`❌ Terjadi kesalahan saat memproses ${command}: ${err?.message}`);
        }
        return true;
    }
};
