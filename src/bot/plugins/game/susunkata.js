module.exports = {
    name: 'susunkata',
    category: 'game',
    commands: ['susunkata', 'main-susunkata', 'gm-susnata'],
    commandAliases: { 'main-susunkata': 'susunkata', 'gm-susnata': 'susunkata' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
