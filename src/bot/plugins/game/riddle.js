module.exports = {
    name: 'riddle',
    category: 'game',
    commands: ['riddle', 'main-riddle', 'gm-riddle'],
    commandAliases: { 'main-riddle': 'riddle', 'gm-riddle': 'riddle' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
