export default {
    name: 'tebakbendera',
    category: 'game',
    commands: ['tebakbendera', 'main-tebakbendera', 'gm-tebeera'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
