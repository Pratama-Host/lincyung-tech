module.exports = {
    name: 'stopautojpmtag',
    category: 'broadcast',
    commands: ['stopautojpmtag', 'siarkan-stopautojpmtag', 'bc-stootag'],
    commandAliases: { 'siarkan-stopautojpmtag': 'stopautojpmtag', 'bc-stootag': 'stopautojpmtag' },

    async execute(ctx) {
        const { isCreator, Reply } = ctx;

        if (!isCreator) return Reply(global.mess.owner);
        if (!global._autoJpmTagInterval) return Reply("❌ Auto JPM Tag tidak sedang berjalan.");
        clearInterval(global._autoJpmTagInterval);
        global._autoJpmTagInterval = null;
        Reply(`\`⌜ Auto JPM Tag ⌟\`\n> ◦ Status : *Dihentikan*`);
        return true;
    }
};
