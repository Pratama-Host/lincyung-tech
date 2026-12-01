module.exports = {
    name: 'tebakmakanan',
    category: 'game',
    commands: ['tebakmakanan', 'main-tebakmakanan', 'gm-tebanan'],
    commandAliases: { 'main-tebakmakanan': 'tebakmakanan', 'gm-tebanan': 'tebakmakanan' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
