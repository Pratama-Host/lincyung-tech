export default {
    name: 'tebaklirik',
    category: 'game',
    commands: ['tebaklirik', 'main-tebaklirik', 'gm-teblrik'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
