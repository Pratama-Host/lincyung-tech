import __imp0 from './_helper.js';
const { getGroupObj } = __imp0;

export default {
    name: 'resetintro',
    category: 'group',
    commands: ['resetintro', 'kelolagrup-resetintro', 'gr-resitro'],

    async execute(ctx) {
        const { m, isCreator, Reply } = ctx;

        if (!m.isGroup) return Reply(global.mess.group);
        if (!m.isAdmin && !isCreator) return Reply(global.mess.admin);
        delete getGroupObj(m.chat).introText;
        return Reply('✅ Format intro grup dikembalikan ke default.');
    }
};
