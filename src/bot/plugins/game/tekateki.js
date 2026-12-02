export default {
    name: 'tekateki',
    category: 'game',
    commands: ['tekateki', 'main-tekateki', 'gm-tekteki'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
