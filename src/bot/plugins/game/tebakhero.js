export default {
    name: 'tebakhero',
    category: 'game',
    commands: ['tebakhero', 'main-tebakhero', 'gm-tebkero'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
