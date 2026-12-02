import __imp0 from './_helper.js';
const { formatCard, loadScraper, getQuotedText } = __imp0;

export default {
    name: 'ringkas',
    category: 'extras',
    commands: ['ringkas', 'summarize', 'ex-ringkas'],

    async execute(ctx) {
        const { masdo, m, text, body, Reply, example } = ctx;

        const sourceText = text.trim() || getQuotedText(m);
        if (!sourceText || sourceText.length < 40) {
            return Reply(example('<teks panjang minimal 40 karakter>\n> Atau reply pesan panjang dengan perintah ini.'));
        }

        await masdo.sendMessage(m.chat, { react: { text: '📝', key: m.key } }).catch(() => {});
        try {
            const sum = await loadScraper('summarizerorg.mjs');
            const res = await sum.summarize(sourceText);
            const resultText = typeof res === 'string' ? res : (res?.summary || res?.text || '');
            if (!resultText) return Reply('❌ Gagal meringkas teks.');

            const caption = formatCard({
                icon: '📝',
                title: 'AI SUMMARIZER',
                rows: [
                    { label: 'Panjang Asli', value: `${sourceText.length} karakter` },
                    { label: 'Ringkasan', value: `${resultText.length} karakter` }
                ],
                body: resultText,
                footer: `Ringkasan otomatis • ${global.botname || 'Lincyung Tech'}`
            });
            return Reply(caption);
        } catch (e) {
            return Reply(`❌ Gagal meringkas: ${e.message}`);
        }
        return true;
    }
};
