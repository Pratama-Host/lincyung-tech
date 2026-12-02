import __imp0 from './_helper.js';
const { callEngine } = __imp0;

export default {
    name: 'calllogout',
    category: 'call',
    commands: ['calllogout', 'panggil-calllogout', 'ca-caloout'],

    async execute(ctx) {
        const { isCreator, Reply } = ctx;

        if (!isCreator) return Reply(global.mess.owner);
        try {
            await callEngine.logoutCaller();
            return Reply('✅ Sesi akun MeowCaller berhasil dihapus. Gunakan `.callpair <nomor>` untuk menautkan ulang.');
        } catch (err) {
            return Reply(`❌ Gagal logout caller: ${err.message}`);
        }
        return true;
    }
};
