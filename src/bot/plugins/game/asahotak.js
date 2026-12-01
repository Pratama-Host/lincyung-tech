module.exports = {
    name: 'asahotak',
    category: 'game',
    commands: ['asahotak', 'main-asahotak', 'gm-asaotak'],
    commandAliases: { 'main-asahotak': 'asahotak', 'gm-asaotak': 'asahotak' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
