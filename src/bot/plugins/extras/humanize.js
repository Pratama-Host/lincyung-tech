import __imp0 from './_helper.js';
const { trimText, formatCard, loadScraper, getQuotedText } = __imp0;

export default {
    name: 'humanize',
    category: 'extras',
    commands: ['humanize', 'info-humanize', 'ex-humnize'],

    async execute(ctx) {
        const { masdo, m, text, body, Reply, example } = ctx;

        const input = text.trim() || getQuotedText(m);
        if (!input || input.length < 15) {
            return Reply(example('<teks buatan AI yang mau diperhalus>\n> Atau reply pesan teks.'));
        }

        await masdo.sendMessage(m.chat, { react: { text: '✍️', key: m.key } }).catch(() => {});
        try {
            const dc = await loadScraper('deepchat.mjs');
            const res = await dc.humanize(input);
            const out = typeof res === 'string' ? res : (res?.humanizedText || res?.text || res?.result || '');
            if (!out) return Reply('❌ Gagal memproses AI Humanizer.');

            const caption = formatCard({
                icon: '✍️',
                title: 'AI HUMANIZER',
                body: trimText(out, 3500),
                footer: `Teks telah dipoles agar terasa lebih natural`
            });
            return Reply(caption);
        } catch (e) {
            return Reply(`❌ AI Humanizer error: ${e.message}`);
        }
        return true;
    }
};
