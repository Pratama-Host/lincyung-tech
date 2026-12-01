module.exports = {
    name: 'tebakkata',
    category: 'game',
    commands: ['tebakkata', 'main-tebakkata', 'gm-tebkata'],
    commandAliases: { 'main-tebakkata': 'tebakkata', 'gm-tebkata': 'tebakkata' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
