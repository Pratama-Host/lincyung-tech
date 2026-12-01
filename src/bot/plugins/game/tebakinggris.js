module.exports = {
    name: 'tebakinggris',
    category: 'game',
    commands: ['tebakinggris', 'main-tebakinggris', 'gm-tebnris'],
    commandAliases: { 'main-tebakinggris': 'tebakinggris', 'gm-tebnris': 'tebakinggris' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
