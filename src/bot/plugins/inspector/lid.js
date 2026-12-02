import __imp0 from './_helper.js';
const { formatCard, resolveFullIdentity } = __imp0;

export default {
    name: 'lid',
    category: 'inspector',
    commands: ['lid', 'periksa-lid', 'in-lid'],

    async execute(ctx) {
        const {
            masdo, m, store, text, quoted, isCreator, Reply, loadOwners, botCtx, usedPrefix,
            isPremiumUser
        } = ctx;

        await masdo.sendMessage(m.chat, { react: { text: '🔍', key: m.key } }).catch(() => {});
        try {
            const info = await resolveFullIdentity({
                masdo,
                m,
                store,
                rawInput: text,
                isCreator,
                isPremiumUser,
                loadOwners,
                botCtx
            });

            const waStatus = info.waExists === true
                ? 'Aktif di WhatsApp'
                : info.waExists === false
                    ? 'Tidak Terdaftar'
                    : 'Tidak Dicek';

            const rows = [
                { label: 'Nama', value: info.displayName },
                { label: 'Nomor HP', value: info.phoneNum ? `${info.intl} (${info.phoneNum})` : 'Belum Ter-resolve' },
                { label: 'Negara', value: info.country },
                { label: 'JID', value: info.jid ? `\`${info.jid}\`` : '_Belum ditemukan_' },
                { label: 'LID', value: info.lid ? `\`${info.lid}\`` : '_Belum terekam (butuh interaksi grup)_' },
                { label: 'ID LID', value: info.lidNum ? `\`${info.lidNum}\`` : '-' },
                { label: 'Status WA', value: waStatus },
                { label: 'Role Grup', value: info.groupRole },
                { label: 'Status Bot', value: info.botRole },
                { label: 'Metode', value: `${info.inputType} (${info.sources})` },
                { label: 'Cache LID', value: `${info.totalCached} akun tersimpan` }
            ];

            const card = formatCard({
                icon: '🪪',
                title: 'LID & JID INSPECTOR',
                rows,
                footer: `Tip: ${usedPrefix}lid @tag | reply | 628xxx | 12345@lid  |  ${usedPrefix}listlid (di grup)`
            });

            const mentions = info.jid ? [info.jid] : [];
            await masdo.sendMessage(m.chat, { text: card, mentions }, { quoted: m });
            await masdo.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
        } catch (err) {
            await masdo.sendMessage(m.chat, { react: { text: '❌', key: m.key } }).catch(() => {});
            return Reply(`❌ Gagal memeriksa LID/JID: ${err.message}`);
        }
        return true;
    }
};
