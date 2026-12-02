import __imp0 from './_helper.js';
const { getGroupObj } = __imp0;

export default {
    name: 'resetrulesgrup',
    category: 'group',
    commands: ['resetrulesgrup', 'kelolagrup-resetrulesgrup', 'gr-reslrup'],

    async execute(ctx) {
        const { m, isCreator, Reply } = ctx;

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isAdmin && !isCreator) return Reply(global.mess.admin);
        delete getGroupObj(m.chat).rulesText;
        return Reply('✅ Aturan grup berhasil direset.');
    }
};
