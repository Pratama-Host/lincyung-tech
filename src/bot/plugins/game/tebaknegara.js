module.exports = {
    name: 'tebaknegara',
    category: 'game',
    commands: ['tebaknegara', 'main-tebaknegara', 'gm-tebnara'],
    commandAliases: { 'main-tebaknegara': 'tebaknegara', 'gm-tebnara': 'tebaknegara' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
