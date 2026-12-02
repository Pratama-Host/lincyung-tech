export default {
    name: 'lengkapikalimat',
    category: 'game',
    commands: ['lengkapikalimat', 'main-lengkapikalimat', 'gm-lenimat'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
