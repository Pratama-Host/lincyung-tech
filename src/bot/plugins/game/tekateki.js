module.exports = {
    name: 'tekateki',
    category: 'game',
    commands: ['tekateki', 'main-tekateki', 'gm-tekteki'],
    commandAliases: { 'main-tekateki': 'tekateki', 'gm-tekteki': 'tekateki' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
