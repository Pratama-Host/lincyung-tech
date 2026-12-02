import __imp0 from './_helper.js';
const { MAX_MEMBERS, cleanNum, getUser } = __imp0;

export default {
    name: 'clanjoin',
    category: 'clan',
    commands: ['clanjoin', 'kelolaklan-clanjoin', 'cl-clajoin'],

    async execute(ctx) {
        const { masdo, m, text, Reply, botCtx, usedPrefix } = ctx;
        const clans = botCtx.getSection('clans', masdo) || {};
        const invites = botCtx.getSection('clan_invites', masdo) || {};
        const saveClans = () => botCtx.setSection('clans', clans, masdo);
        const saveInvites = () => botCtx.setSection('clan_invites', invites, masdo);
        const user = getUser(m.sender);

        if (user.clanId && clans[user.clanId]) {
            return Reply(`❌ Kamu sudah berada di clan *${clans[user.clanId].name}*.`);
        }
        let targetId = text.trim().toUpperCase();
        if (!targetId && invites[m.sender]) targetId = invites[m.sender].clanId;
        const clan = clans[targetId]
            || Object.values(clans).find((c) => c.name.toLowerCase() === text.trim().toLowerCase());
        if (!clan) return Reply(`❌ Clan tidak ditemukan. Contoh: \`${usedPrefix}clanjoin <ID_CLAN>\``);
        if (clan.members.length >= MAX_MEMBERS) return Reply('❌ Clan sudah penuh.');

        clan.members.push(m.sender);
        user.clanId = clan.id;
        if (invites[m.sender]) { delete invites[m.sender]; saveInvites(); }
        saveClans();
        return Reply(`✅ Selamat datang @${cleanNum(m.sender)} di *${clan.emblem} ${clan.name}*! (${clan.members.length}/${MAX_MEMBERS} member)`, [m.sender]);
    }
};
