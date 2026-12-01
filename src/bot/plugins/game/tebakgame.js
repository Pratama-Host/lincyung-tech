module.exports = {
    name: 'tebakgame',
    category: 'game',
    commands: ['tebakgame', 'main-tebakgame', 'gm-tebkame'],
    commandAliases: { 'main-tebakgame': 'tebakgame', 'gm-tebkame': 'tebakgame' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
