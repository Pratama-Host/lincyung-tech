module.exports = {
    name: 'tebaklogo',
    category: 'game',
    commands: ['tebaklogo', 'main-tebaklogo', 'gm-tebkogo'],
    commandAliases: { 'main-tebaklogo': 'tebaklogo', 'gm-tebkogo': 'tebaklogo' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
