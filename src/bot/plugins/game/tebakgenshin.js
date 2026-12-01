module.exports = {
    name: 'tebakgenshin',
    category: 'game',
    commands: ['tebakgenshin', 'main-tebakgenshin', 'gm-tebehin'],
    commandAliases: { 'main-tebakgenshin': 'tebakgenshin', 'gm-tebehin': 'tebakgenshin' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
