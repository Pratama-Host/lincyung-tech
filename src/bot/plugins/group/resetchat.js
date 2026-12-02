import { getGroupObj } from './_helper.js';

export default {
    name: 'resetchat',
    category: 'group',
    commands: ['resetchat', 'kelolagrup-resetchat', 'gr-resthat'],

    async execute(ctx) {
        const { m, isCreator, Reply } = ctx;

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isAdmin && !isCreator) return Reply(global.mess.admin);
        getGroupObj(m.chat).chatStats = {};
        return Reply('✅ Statistik Top Chat grup ini berhasil direset.');
    }
};
