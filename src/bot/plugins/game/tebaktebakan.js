export default {
    name: 'tebaktebakan',
    category: 'game',
    commands: ['tebaktebakan', 'main-tebaktebakan', 'gm-tebekan'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
