module.exports = {
    name: 'tebakprofesi',
    category: 'game',
    commands: ['tebakprofesi', 'main-tebakprofesi', 'gm-tebresi'],
    commandAliases: { 'main-tebakprofesi': 'tebakprofesi', 'gm-tebresi': 'tebakprofesi' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
