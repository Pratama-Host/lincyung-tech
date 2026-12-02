export default {
    name: 'tebaknegara',
    category: 'game',
    commands: ['tebaknegara', 'main-tebaknegara', 'gm-tebnara'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
