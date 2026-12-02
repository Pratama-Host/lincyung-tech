export default {
    name: 'tebakkata',
    category: 'game',
    commands: ['tebakkata', 'main-tebakkata', 'gm-tebkata'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
