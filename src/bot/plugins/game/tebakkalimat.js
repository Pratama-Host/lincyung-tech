export default {
    name: 'tebakkalimat',
    category: 'game',
    commands: ['tebakkalimat', 'main-tebakkalimat', 'gm-tebamat'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
