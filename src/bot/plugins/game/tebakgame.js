export default {
    name: 'tebakgame',
    category: 'game',
    commands: ['tebakgame', 'main-tebakgame', 'gm-tebkame'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
