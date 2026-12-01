module.exports = {
    name: 'tebaktebakan',
    category: 'game',
    commands: ['tebaktebakan', 'main-tebaktebakan', 'gm-tebekan'],

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
