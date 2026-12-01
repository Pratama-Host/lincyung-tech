module.exports = {
    name: 'tebakbendera',
    category: 'game',
    commands: ['tebakbendera', 'main-tebakbendera', 'gm-tebeera'],
    commandAliases: { 'main-tebakbendera': 'tebakbendera', 'gm-tebeera': 'tebakbendera' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
