export default {
    name: 'public',
    category: 'owner',
    commands: ['public', 'kelola-public', 'ow-public'],

    async execute(ctx) {
        const { masdo, isCreator, Reply } = ctx;

        if (!isCreator) return Reply(global.mess.owner);
        masdo.public = true;
        global.db.settings.isPublic = true;
        Reply(`\`⌜ Mode Settings ⌟\`\n> ◦ Status : *Public*\n> ◦ Info : *Semua orang dapat menggunakan bot*`);
        return true;
    }
};
