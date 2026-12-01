module.exports = {
    name: 'tebakgambar',
    category: 'game',
    commands: ['tebakgambar', 'main-tebakgambar', 'gm-tebgbar'],
    commandAliases: { 'main-tebakgambar': 'tebakgambar', 'gm-tebgbar': 'tebakgambar' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
