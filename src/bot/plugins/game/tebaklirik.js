module.exports = {
    name: 'tebaklirik',
    category: 'game',
    commands: ['tebaklirik', 'main-tebaklirik', 'gm-teblrik'],

    async execute(ctx) {
        const { Dinz, m, command, startGame } = ctx;

        await startGame(Dinz, m, command);
        return true;
    }
};
