export default {
    name: 'riddle',
    category: 'game',
    commands: ['riddle', 'main-riddle', 'gm-riddle'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
