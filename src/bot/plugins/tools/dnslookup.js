import __imp0 from 'dns';
const dns = __imp0.promises;
import __imp1 from '../../../utils/formatter.js';
const { formatCard } = __imp1;

export default {
    name: 'dnslookup',
    category: 'tools',
    commands: ['dnslookup', 'olah-dnslookup', 'tl-dnsokup'],

    async execute(ctx) {
        const { masdo, m, args, text, body, Reply, axios, usedPrefix } = ctx;

        let domain = (args[0] || '').trim().replace(/^https?:\/\//i, '').split('/')[0];
        if (!domain || !domain.includes('.')) {
            return Reply(`🌐 Masukkan domain yang valid.\nContoh: \`${usedPrefix}dnslookup google.com\``);
        }
        await masdo.sendMessage(m.chat, { react: { text: '🔍', key: m.key } }).catch(() => {});
        try {
            let resultText = '';
            try {
                const { data } = await axios.get(`https://api.hackertarget.com/dnslookup/?q=${encodeURIComponent(domain)}`, { timeout: 10000 });
                if (typeof data === 'string' && !data.toLowerCase().includes('error') && !data.includes('API count')) {
                    resultText = data.trim().slice(0, 1200);
                }
            } catch (_) {}
            if (!resultText) {
                const [aRec, mxRec, nsRec] = await Promise.all([
                    dns.resolve4(domain).catch(() => []),
                    dns.resolveMx(domain).catch(() => []),
                    dns.resolveNs(domain).catch(() => [])
                ]);
                resultText = [
                    `A: ${aRec.join(', ') || '-'}`,
                    `MX: ${mxRec.map((m) => m.exchange).join(', ') || '-'}`,
                    `NS: ${nsRec.join(', ') || '-'}`
                ].join('\n');
            }
            await Reply(formatCard({ icon: '🌐', title: `DNS LOOKUP: ${domain}`, body: resultText }));
            await masdo.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
        } catch (e) {
            return Reply(`❌ Gagal DNS lookup: ${e.message}`);
        }
        return true;
    }
};
