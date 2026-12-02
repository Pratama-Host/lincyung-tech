export default {
    name: 'self',
    category: 'owner',
    commands: ['self', 'kelola-self', 'ow-self'],

    async execute(ctx) {
        const { masdo, isCreator, Reply } = ctx;

        if (!isCreator) return Reply(global.mess.owner);
        masdo.public = false;
        global.db.settings.isPublic = false;
        Reply(`\`⌜ Mode Settings ⌟\`\n> ◦ Status : *Self*\n> ◦ Info : *Hanya owner yang dapat menggunakan bot*`);
        return true;
    }
};
