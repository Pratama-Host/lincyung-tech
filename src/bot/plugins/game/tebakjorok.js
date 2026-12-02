export default {
    name: 'tebakjorok',
    category: 'game',
    commands: ['tebakjorok', 'main-tebakjorok', 'gm-tebjrok'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
