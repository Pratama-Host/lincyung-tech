export default {
    name: 'tebaklagu',
    category: 'game',
    commands: ['tebaklagu', 'main-tebaklagu', 'gm-tebkagu'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
