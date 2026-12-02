import __imp0 from './_helper.js';
const { formatCard, requireMainSetupAccess, updateSettingsScalar } = __imp0;

export default {
    name: 'setpackname',
    category: 'setup',
    commands: ['setpackname', 'setpack', 'st-setcame'],

    async execute(ctx) {
        if (!requireMainSetupAccess(ctx)) return true;
        const { masdo, m, text, Reply, example } = ctx;

        const newPack = (text || '').trim();
        if (!newPack) {
            return Reply(example('Lincyung Tech Sticker'));
        }
        if (newPack.length > 60) {
            return Reply('❌ Packname maksimal 60 karakter.');
        }

        const oldPack = global._mainConfig?.packname || global.packname || '-';
        updateSettingsScalar('packname', newPack);
        await masdo.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});

        return Reply(formatCard({
            icon: '🖼️',
            title: 'PACKNAME STIKER BOT UTAMA DIUBAH',
            rows: [
                { label: 'Sebelumnya', value: oldPack },
                { label: 'Baru', value: newPack },
                { label: 'Info', value: 'Otomatis dipakai saat membuat stiker baru' },
                { label: 'Penyimpanan', value: 'Permanen di settings.js (Bot Utama)' }
            ]
        }));
    }
};
