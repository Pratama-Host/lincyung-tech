module.exports = {
    name: 'tebakhero',
    category: 'game',
    commands: ['tebakhero', 'main-tebakhero', 'gm-tebkero'],
    commandAliases: { 'main-tebakhero': 'tebakhero', 'gm-tebkero': 'tebakhero' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
