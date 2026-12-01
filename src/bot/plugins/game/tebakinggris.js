module.exports = {
    name: 'tebakinggris',
    category: 'game',
    commands: ['tebakinggris', 'main-tebakinggris', 'gm-tebnris'],

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
