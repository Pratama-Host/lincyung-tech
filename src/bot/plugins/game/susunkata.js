export default {
    name: 'susunkata',
    category: 'game',
    commands: ['susunkata', 'main-susunkata', 'gm-susnata'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
