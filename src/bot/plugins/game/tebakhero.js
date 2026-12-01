module.exports = {
    name: 'tebakhero',
    category: 'game',
    commands: ['tebakhero', 'main-tebakhero', 'gm-tebkero'],

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
