export default {
    name: 'tebaklogo',
    category: 'game',
    commands: ['tebaklogo', 'main-tebaklogo', 'gm-tebkogo'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
