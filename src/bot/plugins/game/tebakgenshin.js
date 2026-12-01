module.exports = {
    name: 'tebakgenshin',
    category: 'game',
    commands: ['tebakgenshin', 'main-tebakgenshin', 'gm-tebehin'],

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
