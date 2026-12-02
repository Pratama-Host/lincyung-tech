import __imp0 from './_helper.js';
const { callEngine, formatCard, toMono, toBoldSans } = __imp0;

export default {
    name: 'calllink',
    category: 'call',
    commands: ['calllink', 'panggil-calllink', 'ca-callink'],

    async execute(ctx) {
        const { masdo, m, args, text, body, Reply, prefixMgr, usedPrefix } = ctx;
        const pfx = prefixMgr ? prefixMgr.getDisplayPrefix(global.db?.settings) : (usedPrefix || '.');

        const mediaArg = (args[0] || '').toLowerCase();
        const media = ['audio', 'voice', 'suara'].includes(mediaArg) ? 'audio' : 'video';
        await masdo.sendMessage(m.chat, { react: { text: '⏳', key: m.key } }).catch(() => {});
        try {
            const res = await callEngine.createBaileysCallLink(masdo, media);
            await masdo.sendMessage(m.chat, { react: { text: '✅', key: m.key } }).catch(() => {});
            return Reply(formatCard({
                icon: media === 'video' ? '📹' : '📞',
                title: 'WHATSAPP CALL LINK',
                rows: [
                    { label: 'Tipe', value: toBoldSans(media === 'video' ? 'Video Call' : 'Voice Call') },
                    { label: 'Engine', value: toMono('Baileys Native') }
                ],
                body: res.url,
                footer: `untuk streaming video yt di call, gunakan ${pfx}playcall video <judul>`
            }));
        } catch (err) {
            await masdo.sendMessage(m.chat, { react: { text: '❌', key: m.key } }).catch(() => {});
            return Reply(`❌ Gagal membuat call link via Baileys: ${err.message}`);
        }
        return true;
    }
};
