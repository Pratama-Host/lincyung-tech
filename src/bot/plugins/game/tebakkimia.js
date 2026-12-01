module.exports = {
    name: 'tebakkimia',
    category: 'game',
    commands: ['tebakkimia', 'main-tebakkimia', 'gm-tebkmia'],
    commandAliases: { 'main-tebakkimia': 'tebakkimia', 'gm-tebkmia': 'tebakkimia' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
