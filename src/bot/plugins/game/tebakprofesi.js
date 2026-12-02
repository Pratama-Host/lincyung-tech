export default {
    name: 'tebakprofesi',
    category: 'game',
    commands: ['tebakprofesi', 'main-tebakprofesi', 'gm-tebresi'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
