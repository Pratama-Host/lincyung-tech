export default {
    name: 'tebakmakanan',
    category: 'game',
    commands: ['tebakmakanan', 'main-tebakmakanan', 'gm-tebanan'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
