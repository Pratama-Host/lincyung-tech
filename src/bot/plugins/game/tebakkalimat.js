module.exports = {
    name: 'tebakkalimat',
    category: 'game',
    commands: ['tebakkalimat', 'main-tebakkalimat', 'gm-tebamat'],
    commandAliases: { 'main-tebakkalimat': 'tebakkalimat', 'gm-tebamat': 'tebakkalimat' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
