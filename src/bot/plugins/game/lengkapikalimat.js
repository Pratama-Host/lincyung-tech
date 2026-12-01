module.exports = {
    name: 'lengkapikalimat',
    category: 'game',
    commands: ['lengkapikalimat', 'main-lengkapikalimat', 'gm-lenimat'],
    commandAliases: { 'main-lengkapikalimat': 'lengkapikalimat', 'gm-lenimat': 'lengkapikalimat' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
