module.exports = {
    name: 'tebakhewan',
    category: 'game',
    commands: ['tebakhewan', 'main-tebakhewan', 'gm-tebhwan'],
    commandAliases: { 'main-tebakhewan': 'tebakhewan', 'gm-tebhwan': 'tebakhewan' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
