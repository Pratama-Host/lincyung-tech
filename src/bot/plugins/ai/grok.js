export default {
    name: 'grok',
    category: 'ai',
    commands: ['grok', 'info-grok', 'ai-grok'],

    async execute(ctx) {
        const { masdo, m, command, text, isCreator, Reply, axios, checkLimit, addLimit } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        let q = text || m.quoted?.text || m.quoted?.conversation || '';
        if (!q || q.trim().length === 0) {
            return Reply(`\`⌜ Grok xAI ⌟\`\n> ◦ *Format :* ${command} pertanyaan`);
        }

        await masdo.sendMessage(m.chat, { react: { text: '🤖', key: m.key } }).catch(() => {});
        Reply(global.mess.wait);

        const baseUrl = global.apiMasdo;
        const apiKey = global.ApikeyMasdo;

        try {
            const res = await axios.get(`${baseUrl}/ai/grok?apikey=${apiKey}&question=${encodeURIComponent(q.trim())}`, { timeout: 45000 });
            const result = res.data?.result;
            if (!result) throw new Error("Grok AI tidak memberikan respon.");

            await Reply(result);
            addLimit(m.sender, isCreator);
            await masdo.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
        } catch (e) {
            await masdo.sendMessage(m.chat, { react: { text: '❌', key: m.key } }).catch(() => {});
            Reply(`❌ Grok Error: ${e.response?.data?.error || e.message}`);
        }
        return true;
    }
};
