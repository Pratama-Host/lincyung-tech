export default {
    name: 'tebakgenshin',
    category: 'game',
    commands: ['tebakgenshin', 'main-tebakgenshin', 'gm-tebehin'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
