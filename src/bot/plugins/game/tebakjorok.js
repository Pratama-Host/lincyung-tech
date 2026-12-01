module.exports = {
    name: 'tebakjorok',
    category: 'game',
    commands: ['tebakjorok', 'main-tebakjorok', 'gm-tebjrok'],
    commandAliases: { 'main-tebakjorok': 'tebakjorok', 'gm-tebjrok': 'tebakjorok' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
