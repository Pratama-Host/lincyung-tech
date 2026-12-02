import __imp0 from './_helper.js';
const { formatCard } = __imp0;

export default {
    name: 'galist',
    category: 'group',
    commands: ['galist', 'kelolagrup-galist', 'gr-galist'],

    async execute(ctx) {
        const { masdo, m, Reply, botCtx } = ctx;

        const giveaways = botCtx.getSection('giveaways', masdo) || {};
        const items = Object.values(giveaways).filter((g) => !m.isGroup || g.chatId === m.chat);
        if (!items.length) return Reply('📋 Belum ada giveaway yang tercatat.');
        const body = items.slice(-10).map((g) => {
            const st = g.ended ? '🔴 Selesai' : '🟢 Aktif';
            return `◦ \`${g.id}\` | ${st} | *${g.title}* (${g.participants.length} peserta)`;
        }).join('\n');
        return Reply(formatCard({ icon: '🎁', title: 'DAFTAR GIVEAWAY', body }));
    }
};
