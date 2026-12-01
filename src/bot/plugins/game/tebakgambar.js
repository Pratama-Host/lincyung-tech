module.exports = {
    name: 'tebakgambar',
    category: 'game',
    commands: ['tebakgambar', 'main-tebakgambar', 'gm-tebgbar'],

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
