module.exports = {
    name: 'sambungkata',
    category: 'game',
    commands: ['sambungkata', 'main-sambungkata', 'gm-samnata'],
    commandAliases: { 'main-sambungkata': 'sambungkata', 'gm-samnata': 'sambungkata' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
