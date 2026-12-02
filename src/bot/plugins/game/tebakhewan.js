export default {
    name: 'tebakhewan',
    category: 'game',
    commands: ['tebakhewan', 'main-tebakhewan', 'gm-tebhwan'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
