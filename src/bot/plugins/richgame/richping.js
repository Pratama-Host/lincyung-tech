import __imp0 from './_helper.js';
const { os, formatCard, sendRichPingDashboard, formatBytes, formatUptime } = __imp0;

export default {
    name: 'richping',
    category: 'richgame',
    commands: ['richping', 'main-richping', 'rg-ricping'],

    async execute(ctx) {
        const { masdo, m, text, Reply } = ctx;

        const start = Date.now();
        await masdo.sendMessage(m.chat, { react: { text: '⚡', key: m.key } }).catch(() => {});
        try {
            const latency = Math.max(1, Date.now() - start);
            await sendRichPingDashboard(masdo, m, latency);
            await masdo.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
        } catch (err) {
            const latency = Math.max(1, Date.now() - start);
            const mem = process.memoryUsage();
            return Reply(formatCard({
                icon: '⚡',
                title: 'SERVER MONITOR',
                rows: [
                    { label: 'Latency', value: `${latency} ms` },
                    { label: 'Bot Uptime', value: formatUptime(process.uptime()) },
                    { label: 'RAM Heap', value: `${formatBytes(mem.heapUsed)} / ${formatBytes(mem.heapTotal)}` },
                    { label: 'Node.js', value: process.version },
                    { label: 'Platform', value: `${os.platform()} ${os.arch()} (${os.cpus().length} core)` }
                ]
            }));
        }
        return true;
    }
};
