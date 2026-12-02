export default {
    name: 'asahotak',
    category: 'game',
    commands: ['asahotak', 'main-asahotak', 'gm-asaotak'],

    async execute(ctx) {
        const { masdo, m, command, startGame } = ctx;

        await startGame(masdo, m, command);
        return true;
    }
};
