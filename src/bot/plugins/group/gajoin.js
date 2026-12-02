import __imp0 from './_helper.js';
const { cleanNum } = __imp0;

export default {
    name: 'gajoin',
    category: 'group',
    commands: ['gajoin', 'kelolagrup-gajoin', 'gr-gajoin'],

    async execute(ctx) {
        const { masdo, m, args, Reply, botCtx, usedPrefix } = ctx;

        const giveaways = botCtx.getSection('giveaways', masdo) || {};
        let id = (args[0] || '').trim().toUpperCase();
        if (!id) {
            const activeInChat = Object.values(giveaways).find((g) => g.chatId === m.chat && !g.ended);
            if (activeInChat) id = activeInChat.id;
        }
        const ga = giveaways[id];
        if (!ga) return Reply(`❌ Giveaway tidak ditemukan. Cek ID lewat \`${usedPrefix}galist\`.`);
        if (ga.ended) return Reply('❌ Giveaway tersebut sudah berakhir.');
        if (ga.participants.includes(m.sender)) return Reply('✅ Kamu sudah terdaftar di giveaway ini.');
        ga.participants.push(m.sender);
        botCtx.setSection('giveaways', giveaways, masdo);
        return Reply(`🎉 @${cleanNum(m.sender)} berhasil bergabung ke *${ga.title}* (\`${id}\`)!\nTotal peserta: *${ga.participants.length}* orang.`, [m.sender]);
    }
};
