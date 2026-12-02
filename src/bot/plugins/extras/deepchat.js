import __imp0 from './_helper.js';
const { trimText, formatCard, loadScraper, getQuotedText } = __imp0;

export default {
    name: 'deepchat',
    category: 'extras',
    commands: ['deepchat', 'info-deepchat', 'ex-deechat'],

    async execute(ctx) {
        const { masdo, m, text, body, Reply, example } = ctx;

        const prompt = text.trim() || getQuotedText(m);
        if (!prompt) return Reply(example('Jelaskan cara kerja black hole secara singkat'));

        await masdo.sendMessage(m.chat, { react: { text: '🤖', key: m.key } }).catch(() => {});
        try {
            const dc = await loadScraper('deepchat.mjs');
            const res = await dc.chat(prompt);
            const answer = typeof res === 'string' ? res : (res?.text || res?.reply || res?.content || '');
            if (!answer) return Reply('❌ AI tidak mengembalikan jawaban.');

            const caption = formatCard({
                icon: '🤖',
                title: 'DEEPCHAT AI',
                body: trimText(answer, 3500),
                footer: `DeepChat Assistant • ${global.botname || 'Lincyung Tech'}`
            });
            return Reply(caption);
        } catch (e) {
            return Reply(`❌ DeepChat error: ${e.message}`);
        }
        return true;
    }
};
