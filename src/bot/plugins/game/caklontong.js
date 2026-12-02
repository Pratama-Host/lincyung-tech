export default {
    name: 'caklontong',
    category: 'game',
    commands: ['caklontong', 'main-caklontong', 'gm-caknong'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
