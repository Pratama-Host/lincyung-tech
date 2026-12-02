export default {
    name: 'tebakgambar',
    category: 'game',
    commands: ['tebakgambar', 'main-tebakgambar', 'gm-tebgbar'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
