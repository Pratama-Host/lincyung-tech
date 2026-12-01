module.exports = {
    name: 'tebaktebakan',
    category: 'game',
    commands: ['tebaktebakan', 'main-tebaktebakan', 'gm-tebekan'],
    commandAliases: { 'main-tebaktebakan': 'tebaktebakan', 'gm-tebekan': 'tebaktebakan' },

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
