import __imp0 from './_helper.js';
const { callEngine } = __imp0;

export default {
    name: 'stopcall',
    category: 'call',
    commands: ['stopcall', 'panggil-stopcall', 'ca-stocall'],

    async execute(ctx) {
        const { masdo, m, text, Reply } = ctx;

        await masdo.sendMessage(m.chat, { react: { text: '🛑', key: m.key } }).catch(() => {});
        try {
            const res = await callEngine.stopCalls();
            const stopped = Number(res?.stopped || 0);
            return Reply(stopped > 0
                ? `🛑 Berhasil menghentikan *${stopped}* panggilan aktif beserta antreannya.`
                : 'ℹ️ Tidak ada panggilan aktif yang sedang berjalan.'
            );
        } catch (err) {
            return Reply(`❌ Gagal menghentikan panggilan: ${err.message}`);
        }
        return true;
    }
};
