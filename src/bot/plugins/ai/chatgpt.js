export default {
    name: 'chatgpt',
    category: 'ai',
    commands: ['chatgpt', 'info-chatgpt', 'ai-chatgpt'],

    async execute(ctx) {
        const { masdo, m, command, text, isCreator, Reply, axios, checkLimit, addLimit } = ctx;

        if (checkLimit(m.sender, isCreator)) return Reply(global.mess.limit);
        let q = text || m.quoted?.text || m.quoted?.conversation || '';
        if (!q || q.trim().length === 0) {
            return Reply(`\`⌜ ChatGPT ⌟\`\n> ◦ *Format :* ${command} pertanyaan`);
        }

        await masdo.sendMessage(m.chat, { react: { text: '🤖', key: m.key } }).catch(() => {});
        Reply(global.mess.wait);

        const baseUrl = global.apiMasdo;
        const apiKey = global.ApikeyMasdo;

        try {
            const res = await axios.get(`${baseUrl}/ai/chatgpt?apikey=${apiKey}&question=${encodeURIComponent(q.trim())}`, { timeout: 45000 });
            const result = res.data?.result;
            if (!result) throw new Error("ChatGPT tidak memberikan respon.");

            await Reply(result);
            addLimit(m.sender, isCreator);
            await masdo.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
        } catch (e) {
            await masdo.sendMessage(m.chat, { react: { text: '❌', key: m.key } }).catch(() => {});
            Reply(`❌ ChatGPT Error: ${e.response?.data?.error || e.message}`);
        }
        return true;
    }
};
