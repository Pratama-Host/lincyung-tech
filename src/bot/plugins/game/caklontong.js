module.exports = {
    name: 'caklontong',
    category: 'game',
    commands: ['caklontong', 'main-caklontong', 'gm-caknong'],
    commandAliases: { 'main-caklontong': 'caklontong', 'gm-caknong': 'caklontong' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
